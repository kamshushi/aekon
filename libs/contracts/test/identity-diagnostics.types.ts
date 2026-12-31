import type {
  IdentityDiagnosticsClient,
  PingRequest,
  PingResponse,
} from "../generated/identity/v1/diagnostics";
import type { Observable } from "rxjs";

// The compiler checks this fixture. Nothing calls it at runtime.
export function checkPing(
  client: IdentityDiagnosticsClient,
): Observable<PingResponse> {
  const validRequest = { requestId: "lesson-03" } satisfies PingRequest;

  // @ts-expect-error Omitting the generated requestId must fail type checking.
  client.ping({});

  // @ts-expect-error Protobuf string fields must be supplied as strings.
  client.ping({ requestId: 42 });

  return client.ping(validRequest);
}
