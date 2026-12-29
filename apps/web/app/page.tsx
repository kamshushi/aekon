import GatewayCheck from './gateway-check';

export default function Home() {
  return (
    <>
      <header>
        <div className="brand">
          <svg width="34" height="34" viewBox="0 0 36 36" aria-hidden="true">
            <path fill="#50dabb" d="M18 2 34 11 18 20 2 11Z"/>
            <path fill="white" d="M2 16 18 25 34 16V21L18 30 2 21Z"/>
            <path fill="#86a8bf" d="M2 24 18 33 34 24V27L18 36 2 27Z"/>
          </svg>
          Aekon
        </div>
        <span className="tag">Local development</span>
      </header>
      <main>
        <p className="eyebrow">System status</p>
        <h1>API Gateway</h1>
        <p>Check whether the web app can reach the NestJS Gateway.</p>
        <GatewayCheck />
      </main>
    </>
  );
}
