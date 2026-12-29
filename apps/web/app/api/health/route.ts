const headers = { 'Cache-Control': 'no-store' };

function failure(status: number, error: string) {
  return Response.json({ error }, { status, headers });
}

export async function GET() {
  const origin = process.env.GATEWAY_ORIGIN ?? 'http://127.0.0.1:3100';
  const deadline = AbortSignal.timeout(3000);

  try {
    const response = await fetch(new URL('/health/live', origin), {
      cache: 'no-store',
      signal: deadline,
      redirect: 'error',
    });

    if (response.status !== 200) {
      return failure(502, 'Gateway returned HTTP ' + response.status + '.');
    }

    const body = await response.json();
    if (body?.service !== 'api-gateway' || body?.status !== 'ok') {
      return failure(502, 'Unexpected Gateway response.');
    }

    return Response.json({ service: body.service, status: body.status }, { headers });
  } catch (error) {
    if (deadline.aborted) return failure(504, 'Gateway did not respond within 3 seconds.');
    if (error instanceof SyntaxError) return failure(502, 'Gateway returned invalid JSON.');
    return failure(503, 'Next.js could not reach the Gateway. Check the server and its address.');
  }
}
