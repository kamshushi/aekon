import { expect, test } from '@playwright/test';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import path from 'node:path';
import { createServer } from 'node:http';

// Own the Node processes directly so teardown doesn't depend on a shell killing its children.
async function startServer(args: string[], env: Record<string, string>, ready: string) {
  const child = spawn(process.execPath, args, {
    env: { ...process.env, ...env },
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  const exited = once(child, 'exit');
  const stop = async () => {
    child.kill();
    await exited;
  };
  const timer = setTimeout(() => child.kill(), 25000);
  try {
    let output = '';
    for await (const chunk of child.stdout.iterator({ destroyOnReturn: false })) {
      output += chunk;
      if (output.includes(ready)) {
        child.stdout.resume();
        return stop;
      }
    }
    throw new Error('Server did not start: ' + output);
  } catch (error) {
    await stop();
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

function startGateway() {
  return startServer([path.resolve('../api-gateway/dist/main.js')], { PORT: '3201' }, 'Gateway listening at');
}

let stopWeb: (() => Promise<void>) | undefined;
test.beforeAll(async () => {
  stopWeb = await startServer(
    [require.resolve('next/dist/bin/next'), 'start', '--hostname', '127.0.0.1', '--port', '3200'],
    { GATEWAY_ORIGIN: 'http://127.0.0.1:3201' },
    'Ready in',
  );
});
test.afterAll(async () => { await stopWeb?.(); });

test('online → offline after reload → online by retrying in the same page', async ({ page }) => {
  let stop = await startGateway();
  try {
    await page.goto('/');
    const status = page.getByRole('status');
    await expect(status).toContainText('Online');
    await expect(page.getByText('HTTP 200')).toBeVisible();

    await stop();
    await page.reload();
    await expect(status).toContainText('Offline');
    await expect(page.getByText('HTTP 503')).toBeVisible();

    stop = await startGateway();
    let release!: () => void;
    const pending = new Promise<void>(resolve => { release = resolve; });
    await page.route('**/api/health', async route => {
      await pending;
      await route.continue();
    });
    const before = await page.evaluate(() => performance.timeOrigin);
    await page.getByRole('button', { name: 'Retry' }).click();
    await expect(status).toContainText('Checking');
    await expect(page.getByRole('button')).toBeDisabled();
    release();
    await expect(status).toContainText('Online');
    expect(await page.evaluate(() => performance.timeOrigin)).toBe(before);
    await page.setViewportSize({ width: 375, height: 812 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  } finally {
    await stop();
  }
});

test('unexpected responses and slow upstreams never appear healthy', async ({ request }) => {
  const server = createServer((req, res) => {
    if (req.url !== '/health/live') return res.writeHead(404).end();
    if (!slow) res.end(JSON.stringify({ service: 'other', status: 'ok' }));
  });
  let slow = false;
  server.listen(3201, '127.0.0.1');
  await once(server, 'listening');
  try {
    const wrong = await request.get('/api/health');
    expect(wrong.status()).toBe(502);
    expect(wrong.headers()['cache-control']).toContain('no-store');
    slow = true;
    expect((await request.get('/api/health')).status()).toBe(504);
  } finally {
    server.closeAllConnections();
    server.close();
  }
});
