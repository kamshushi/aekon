const { test } = require('node:test');
const assert = require('node:assert/strict');
const { NestFactory } = require('@nestjs/core');
const { AppModule } = require('../dist/app.module');
const { readPort } = require('../dist/port');

test('PORT defaults only when absent and accepts valid overrides', () => {
  assert.equal(readPort(undefined), 3100);
  assert.equal(readPort('3101'), 3101);
  assert.equal(readPort('1'), 1);
  assert.equal(readPort('65535'), 65535);
});

test('PORT rejects malformed and out-of-range settings', () => {
  for (const value of ['', ' ', '0', '-1', '1.5', '1e3', '3100abc', '65536']) {
    assert.throws(() => readPort(value), /PORT/, value);
  }
});

test('Gateway HTTP routing', async (t) => {
  const app = await NestFactory.create(AppModule, { logger: false });
  t.after(() => app.close());
  await app.listen(0, '127.0.0.1');
  const base = await app.getUrl();

  await t.test('GET /health/live returns the Gateway identity as JSON', async () => {
    const response = await fetch(base + '/health/live');
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /^application\/json/);
    assert.deepEqual(await response.json(), { service: 'api-gateway', status: 'ok' });
  });

  await t.test('GET /health/missing returns 404', async () => {
    const response = await fetch(base + '/health/missing');
    assert.equal(response.status, 404);
    assert.equal((await response.json()).statusCode, 404);
  });
});
