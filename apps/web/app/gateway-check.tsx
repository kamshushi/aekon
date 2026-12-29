'use client';

import { useEffect, useState } from 'react';

type Check =
  | { state: 'Checking' }
  | {
      state: 'Online' | 'Offline';
      http: number | null;
      message: string;
      elapsed: number;
      checkedAt: string;
    };

export default function GatewayCheck() {
  const [attempt, setAttempt] = useState(0);
  const [check, setCheck] = useState<Check>({ state: 'Checking' });

  useEffect(() => {
    const controller = new AbortController();
    const started = performance.now();

    async function probe() {
      let http: number | null = null;
      let online = false;
      let message = 'Browser could not complete the check. Verify that Next.js is running.';

      try {
        const response = await fetch('/api/health', {
          cache: 'no-store',
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(10000)]),
        });
        http = response.status;
        const data = await response.json();
        online = response.ok && data?.service === 'api-gateway' && data?.status === 'ok';
        message = online
          ? 'The Gateway answered the liveness check.'
          : data?.error ?? 'The check returned an unexpected response.';
      } catch {
        // The page may still be open after the web server stops.
      }

      if (controller.signal.aborted) return;
      setCheck({
        state: online ? 'Online' : 'Offline',
        message,
        http,
        elapsed: Math.round(performance.now() - started),
        checkedAt: new Date().toLocaleTimeString(),
      });
    }

    void probe();
    return () => controller.abort();
  }, [attempt]);

  const checking = check.state === 'Checking';
  function retry() {
    setCheck({ state: 'Checking' });
    setAttempt(previous => previous + 1);
  }

  return (
    <section data-state={check.state} aria-label="Gateway check">
      <div className="summary">
        <div role="status" aria-live="polite">
          <h2><span className="dot" />{check.state}</h2>
          <p>{checking ? 'Waiting for a response…' : check.message}</p>
        </div>
        <button type="button" disabled={checking} onClick={retry}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 2v6h-6"/>
          </svg>
          {checking ? 'Checking…' : check.state === 'Online' ? 'Check again' : 'Retry'}
        </button>
      </div>
      <figure>
        <figcaption>Request path</figcaption>
        <ol>
          <li><b>Browser</b><code>React</code></li>
          <li><b>Next.js</b><code>/api/health</code></li>
          <li><b>NestJS</b><code>/health/live</code></li>
        </ol>
      </figure>
      <dl>
        <div><dt>Web response</dt><dd>{checking ? '—' : check.http ? 'HTTP ' + check.http : 'No response'}</dd></div>
        <div><dt>Round trip</dt><dd>{checking ? '—' : check.elapsed + ' ms'}</dd></div>
        <div><dt>Last checked</dt><dd>{checking ? '—' : check.checkedAt}</dd></div>
      </dl>
    </section>
  );
}
