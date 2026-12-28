# Aekon • Phase 1 learning plan

[Current task and evidence](PROGRESS.md) · [First lesson](lessons/01.md) · [Lesson template](lessons/TEMPLATE.md)

Use the next task as a small, runnable change. If a task contains two ideas you want to study separately, give them lettered checkpoints, such as 08a for rotation and 08b for reuse. Preserve the parent ID. A chapter is complete when its demo works from a clean start and you can explain why.

| Milestone | Tasks | Demo |
|---|---|---|
| [1. First request](#m1) | 01–04 | See the browser reach Nest, then follow a real network call. |
| [2. Identity and sessions](#m2) | 05–10 | Sign in, reload and recover access using the local UI. |
| [3. Workspaces and access](#m3) | 11–14 | Maya and Omar can join one workspace without seeing another. |
| [4. Events with a real failure](#m4) | 15–19 | Observe a committed workspace change survive an offline broker. |
| [5. Projects and workflow provisioning](#m5) | 20–27 | Create APP, lose the reply, then activate the original project. |
| [6. Issues and concurrency](#m6) | 28–33 | Two users can safely create, edit and discuss APP issues. |
| [7. Board and workflow evolution](#m7) | 34–40 | Use the board while a workflow changes and safely resume a stopped migration. |
| [8. Phase 1 verification](#m8) | 41–44 | Demonstrate the complete application on a clean machine with evidence. |

## How to read the tasks

Each experiment describes a future acceptance check. The matching lesson will contain the actual commands, code paths, outputs and recovery instructions once implemented. From the first protected action, test access denial in that same task. From the first eventful mutation, save the business change and outbox together. Reuse the tested publisher, tracing and authorization patterns in every subsequent app. Integrate each new service into Compose and CI as it arrives.

<a id="m1"></a>

## 1. First request

PRD §§10, 16, 20 · ERD §§10, 20

**Milestone demo** — See the browser reach Nest, then follow a real network call.

<a id="t01"></a>

### 01 · Boot one NestJS Gateway

Trace npm → main.ts → AppModule → controller. Add a port setting, GET /health/live and one HTTP test.

- **Try locally** — Start on 3100. Expect 200 and the service name. A missing route returns 404. Change the port and repeat.
- **Explain it back** — Why can a controller exist on disk and still return 404?

<a id="t02"></a>

### 02 · Show reachability in Next.js

Build a small React page with loading, online, offline and retry states. Call the Gateway through a same-origin route or rewrite.

- **Try locally** — Stop the Gateway, reload, then restart and retry without refreshing. Inspect the HTTP request in DevTools.
- **Explain it back** — Which process performs each fetch?

<a id="t03"></a>

### 03 · Generate one typed contract

Define a diagnostic unary method for Identity, choose one editable proto tree and generate shared TS in a repeatable build. Label the method as a teaching probe.

- **Try locally** — Generate twice with no diff. Remove a required property in a test fixture and observe a compile error. Restore it.
- **Explain it back** — Why does a TS interface disappear at runtime?

<a id="t04"></a>

### 04 · Cross a process boundary

Start Identity separately. Gateway calls the probe with a deadline. Add readiness, a correlation ID, structured logs and a minimal CI check for type, build and tests.

- **Try locally** — Stop Identity. Gateway liveness stays 200, readiness fails, UI reports degraded. Restart and trace one request in both logs.
- **Explain it back** — Why keep a responsive process alive when a dependency is down?

<a id="m2"></a>

## 2. Identity and sessions

PRD FR-001, 002, 023 · addendum §2 · ERD §§3–4, 19

**Milestone demo** — Sign in, reload and recover access using the local UI.

<a id="t05"></a>

### 05 · Bring up one isolated database

Verify Docker engine and Compose first. Create identity_db, a restricted role and service migration. Adopt one ORM. Provide disposable test data and a separate test database.

- **Try locally** — Migrate an empty test DB and rerun safely. Restart Postgres, check persistence and observe readiness recover.
- **Explain it back** — What lives in a migration versus a seed?

<a id="t06"></a>

### 06 · Register a user atomically

Define registration REST → gRPC, validation, normalized email uniqueness, password hashing, user.registered contract and transactional outbox. Add creation replay rules.

- **Try locally** — Register twice with different email casing. Confirm one user and one event. Force the event insert to fail and verify no new user.
- **Explain it back** — Why enforce uniqueness even if we check first?

<a id="t07"></a>

### 07 · Issue and verify access tokens

Implement login, Identity signing and JWKS, Gateway validation and authenticated internal principal propagation. Use protected profile read as proof.

- **Try locally** — Valid login returns the caller. Reject expired and wrong-audience fixtures. Exercise overlapping signing keys and reject untrusted caller metadata.
- **Explain it back** — Which claims identify Maya and which permissions can change?

<a id="t08"></a>

### 08 · Rotate and revoke a session

Add hashed opaque refresh families, atomic rotation, reuse detection and logout. Serve local HTTPS with protected cookies and CSRF checks.

- **Try locally** — Refresh once, present the old token again and check the replacement is revoked. A different device stays signed in. Test logout and CSRF rejection.
- **Explain it back** — What remains valid after refresh revocation?

<a id="t09"></a>

### 09 · Connect the account screens

Build registration, login, profile editing, session restoration and logout. Keep access credentials in memory and coordinate concurrent refreshes.

- **Try locally** — Two requests encounter expiration together. Observe one refresh, a successful reload and clean logout without tokens in browser storage or logs.
- **Explain it back** — How can two tabs accidentally trigger reuse detection?

<a id="t10"></a>

### 10 · Verify email and recover an account

Define missing account routes. Use a local test mailbox, expiring single-use verification and reset flows. Revoke refresh sessions on reset and disablement.

- **Try locally** — Verify Maya, reject a used link, reset once and confirm old sessions cannot refresh. Disabled account login fails.
- **Explain it back** — Why is login alone insufficient to accept an invitation?

<a id="m3"></a>

## 3. Workspaces and access

PRD FR-003–006, 020 · ERD §4

**Milestone demo** — Maya and Omar can join one workspace without seeing another.

<a id="t11"></a>

### 11 · Create a tenant

Add workspace create, details, settings, list and switcher. Commit owner membership, workspace and outbox together. Scope reads and retry keys.

- **Try locally** — Create Alpha and Beta with different accounts. Alpha’s owner sees Alpha only. A guessed Beta UUID fails. Roll back membership creation and check all writes.
- **Explain it back** — Which constraint guarantees at most one owner?

<a id="t12"></a>

### 12 · Manage members

Implement add, list, role changes, removal and atomic ownership transfer with role policy tests. Add member management UI.

- **Try locally** — Try concurrent owner transfers. Exactly one active owner remains. A viewer cannot change roles or remove the owner.
- **Explain it back** — What makes at least one owner a transactional rule?

<a id="t13"></a>

### 13 · Invite and accept

Issue hashed, expiring invitations with request deduplication, revocation and verified email checks. Build local invitation and acceptance screens.

- **Try locally** — Wrong account, expired and revoked invitations fail. Double accept once. Remove Omar and replay the accepted link. Membership stays removed.
- **Explain it back** — Why can a replay succeed without restoring access?

<a id="t14"></a>

### 14 · Prove authorization freshness

Define authoritative membership lookup, authenticated service identity, trusted principal and retryable denial on outages. Centralize repeatable tenant fixtures.

- **Try locally** — Revoke Omar while his JWT remains valid. Subsequent protected reads and writes fail even with stale cached data. Stop the authority and verify no data leaks.
- **Explain it back** — What is the time boundary for revocation?

<a id="m4"></a>

## 4. Events with a real failure

PRD FR-021–023 · ERD §§12–13, 16–17 · addendum §§4–7

**Milestone demo** — Observe a committed workspace change survive an offline broker.

<a id="t15"></a>

### 15 · Start Kafka and define contracts

Add local single-broker KRaft, explicit domain topics, topic health, versioned Protobuf envelope, compatibility tests and trace headers.

- **Try locally** — Round-trip workspace.created from stored JSONB to bytes and back. Fail a compatibility check on a reused tag. Verify the aggregate partition key.
- **Explain it back** — What does event schemaVersion describe?

<a id="t16"></a>

### 16 · Drain an outbox

Implement leased claims or short locks, SKIP LOCKED, per-aggregate ordering, bounded backoff, idempotent producer and acknowledgement before marking published.

- **Try locally** — Stop Kafka, create a workspace, see pending row. Restart, inspect the event. Crash after acknowledgement, then verify stable event ID and ordering with two workers.
- **Explain it back** — Which two commits leave a duplicate window?

<a id="t17"></a>

### 17 · Consume exactly one local effect

Use a test-only consumer with a durable counter and unique processed_messages receipt in the same transaction. Commit offsets afterward.

- **Try locally** — Deliver twice. Crash before and after DB commit on separate runs. End with one counter change per logical consumer and event.
- **Explain it back** — Why include consumer name in the unique key?

<a id="t18"></a>

### 18 · Recover poison messages

Add bounded retry topics, explicit dead-letter topics, sanitized diagnostics and audited replay. Define ordering policy for delayed records.

- **Try locally** — Send transient and malformed fixtures. Watch recovery or quarantine. Repair and replay with the same event ID. Confirm unrelated keys progress.
- **Explain it back** — How could retry topics reorder work?

<a id="t19"></a>

### 19 · Follow a distributed trace

Instrument Gateway, gRPC, SQL, publisher and consumer with OpenTelemetry. Add a local collector, trace viewer, latency, backlog and lag metrics.

- **Try locally** — Follow a new workspace through one correlated trace or linked spans. Pause the test consumer and observe lag rise, then clear.
- **Explain it back** — Why is Kafka lag different from outbox age?

<a id="m5"></a>

## 5. Projects and workflow provisioning

PRD FR-007–010, 020 · ERD §§5–6, 11, 14

**Milestone demo** — Create APP, lose the reply, then activate the original project.

<a id="t20"></a>

### 20 · Model project policy

Add Project app, DB, migrations, WORKSPACE and PRIVATE visibility, project roles and audited admin exception. Add scoped list and detail with test fixtures.

- **Try locally** — Maya sees a private project. Omar cannot read it until explicitly added. Workspace revocation overrides project rows. Admin bypass alone never grants assignment.
- **Explain it back** — Who owns the final decision on project access?

<a id="t21"></a>

### 21 · Accept a create command

Atomically save pending project, normalized immutable key, creator admin, defaults, settings, create receipt, saga with separate command key and outbox. Expose 202 and Location.

- **Try locally** — Repeat same key and payload for one project. Changed payload returns 409. Race APP and app. Verify only one project per workspace. Pending blocks the board.
- **Explain it back** — Why are there two idempotency keys?

<a id="t22"></a>

### 22 · Show pending and failed projects

Wire project list, create form, stable status URL, polling with backoff and permission-aware controls. Use fixtures for unimplemented terminal states.

- **Try locally** — Lose POST response and resubmit same intent. A failed poll keeps the previous display. Simulate failed and active responses and verify polling stops.
- **Explain it back** — What state survives a browser reload?

<a id="t23"></a>

### 23 · Build a state machine

Start Workflow with its own database. Generate the real workflow.v1 contract. Implement draft, status, edge and publish validation including same-version references.

- **Try locally** — Publish To Do → In Progress → Done. Reject duplicate initials, missing terminal category, foreign version endpoints and self-loops.
- **Explain it back** — What is the difference between an edge and a status?

<a id="t24"></a>

### 24 · Create or replay the workflow

Implement CreateDefaultWorkflow. Write version, definitions, assignment, receipt and outbox together. Reconstruct replies from the original version.

- **Try locally** — Call twice concurrently with one key. Both replies identify one version. Reject mismatched scope or a second key for the project.
- **Explain it back** — Why keep a receipt after assignment changes?

<a id="t25"></a>

### 25 · Activate APP

Add Project’s durable provisioning worker, short claim transaction, lease fencing and gRPC deadline. Commit activation, references, completed saga and project.created together.

- **Try locally** — Create from UI. Observe 202 → PROVISIONING → ACTIVE on one URL. Repeat with Kafka offline. Create replay returns current project.
- **Explain it back** — Why does gRPC drive activation even though an event exists?

<a id="t26"></a>

### 26 · Recover provisioning

Persist attempts, backoff and sanitized terminal failure. Implement authorized retry on same saga, client retry action and restart recovery.

- **Try locally** — Lose reply after Workflow commits. Restart worker, reject stale lease, force activation rollback, exhaust retries and resume. Confirm one workflow and project.
- **Explain it back** — What if the first worker returns after the next lease starts?

<a id="t27"></a>

### 27 · Administer projects

Expose update, archive, visibility, member management and seeded issue type and priority controls with version checks. Add corresponding UI.

- **Try locally** — Reject foreign defaults and key edits. Disable a type without deleting history. Deny unauthorized retry and writes to archived projects.
- **Explain it back** — Why preserve configuration IDs after disabling them?

<a id="m6"></a>

## 6. Issues and concurrency

PRD FR-011–017, 019–020 · ERD §§7, 15

**Milestone demo** — Two users can safely create, edit and discuss APP issues.

<a id="t28"></a>

### 28 · Prepare the Issue write path

Start Issue DB and app. Add authoritative batched configuration and access lookups, initial workflow lookup, durable create receipt design and lazy write gate initialization.

- **Try locally** — Two writers initialize one gate. Test pending project, revoked caller, disabled type, invalid assignee and unavailable authority. Expect no issue.
- **Explain it back** — Why capture an epoch before remote validation?

<a id="t29"></a>

### 29 · Commit APP-1

Use a shared gate lock and recheck, transactional per-project counter, issue, initial history, request receipt and outbox. Derive reporter server-side.

- **Try locally** — Race Maya and Omar on APP and a separate WEB project. Exercise both commits, either rollback and both rollbacks. Replay a lost response and confirm one issue per request.
- **Explain it back** — Why can rollback free a number while archival cannot?

<a id="t30"></a>

### 30 · Open and list issues

Build create form, paginated REST list and bookmarkable detail with authorized workspace-scoped key resolution.

- **Try locally** — Create APP-1 in two workspaces. Open both scoped URLs and attempt access with the wrong account. Recover from a timed-out create.
- **Explain it back** — Which ID can safely address the record across tenants?

<a id="t31"></a>

### 31 · Edit and assign

Version mutable fields. Recheck gate and permissions. Add PATCH, assignment, type and priority changes, archival, attributable history and outbox.

- **Try locally** — Submit two edits from the same version. One succeeds and one gets 409. Revoke the assignee and retry. Inspect old and new values.
- **Explain it back** — Why can fresh authorization and stale data coexist?

<a id="t32"></a>

### 32 · Discuss an issue

Add own-comment create, list, edit and delete with attribution, pagination, policy and event handling. Show the issue timeline.

- **Try locally** — Omar can comment but cannot edit Maya’s text. Delete own comment, retain audit metadata and verify viewer denial.
- **Explain it back** — Why separate comments from field history?

<a id="t33"></a>

### 33 · Validate and transition

Implement Workflow decision RPC and Issue’s guarded conditional status update, version, history and event. Return a stable conflict on a lost race.

- **Try locally** — Reject To Do → Done. Race two allowed moves from one version. Expect one change, one new history row and one event.
- **Explain it back** — Why can Workflow approve a move that Issue rejects?

<a id="m7"></a>

## 7. Board and workflow evolution

PRD FR-018–019 · §§8, 16 · both migration addenda

**Milestone demo** — Use the board while a workflow changes and safely resume a stopped migration.

<a id="t34"></a>

### 34 · Render the board

Read cards and gate in one snapshot. Fetch immutable definitions in batches. Group by version and status, including empty columns. Add filters and query-string state.

- **Try locally** — Filter by type, priority, text, status and assignee. Reload the URL, check counts and page boundaries. Compare query counts for 1 and 50 cards.
- **Explain it back** — Why group by IDs instead of labels?

<a id="t35"></a>

### 35 · Move a card

Support keyboard and drag actions, accessible status feedback, optimistic rollback and cache refresh. Require server permission on every move.

- **Try locally** — Move using only keys. Cause a stale version and observe the card return with an actionable message. Verify viewer cannot move.
- **Explain it back** — What is the source of truth during optimistic rendering?

<a id="t36"></a>

### 36 · Edit an immutable workflow

Build admin draft, status, transition, selection, publish and assignment UI. Permit configuration before first issue under race-safe checks.

- **Try locally** — Change an empty project safely. On APP with issues, require migration. Confirm v1 definitions and references stay unchanged.
- **Explain it back** — Why can renaming a status affect historical records?

<a id="t37"></a>

### 37 · Preview migration

Persist source, target, mappings, operation key and counts. Preview by source status. Validate completeness, target membership and ambiguity.

- **Try locally** — Create a draft without In Progress. Preview the impact. Missing or duplicate mappings block execution.
- **Explain it back** — How can a valid preview become stale?

<a id="t38"></a>

### 38 · Freeze and revalidate

Close Issue gate exclusively, advance epoch and drain admitted writes. Revalidate frozen set. Expose migration notice and block moves.

- **Try locally** — Race creation and closure. Block edits, archive and moves while comments remain available. A broken mapping reopens source before any batch.
- **Explain it back** — Why must an old request fail even after reopening?

<a id="t39"></a>

### 39 · Move resumable batches

Persist cursors and batch receipts. Commit changes, versions, history and events together. Render mixed-version board using both definitions.

- **Try locally** — Move two of five issues and interrupt. Restart and replay batch. Check no double history, correct counts and both groups. Gate stays closed.
- **Explain it back** — Which service can prove that a batch committed?

<a id="t40"></a>

### 40 · Finish migration safely

Verify zero source rows, switch assignment durably, reopen matching gate for target, advance epoch and confirm completion.

- **Try locally** — Interrupt after assignment and again after reopening. Resume each time. Old writes stay rejected and new ones use target. Old history remains readable.
- **Explain it back** — Why is assignment activation a separate recovery step?

<a id="m8"></a>

## 8. Phase 1 verification

PRD §§15–18 · ERD §§16–22 and decision addendum

**Milestone demo** — Demonstrate the complete application on a clean machine with evidence.

<a id="t41"></a>

### 41 · Rehearse isolation

Run a role and tenant matrix across every protected read and write. Include session, cookie, caller trust, log redaction and secret handling checks.

- **Try locally** — Try guessed UUIDs and issue keys, stale projections, revoked access with a valid JWT and unavailable authorities. Confirm no forbidden reads or writes.
- **Explain it back** — Which checks must run after revocation?

<a id="t42"></a>

### 42 · Exercise operations

Test all domain publishers, retries, lag, traces, broker and service restarts. Document retention, topic configuration, ACLs, secure deployment settings and recovery.

- **Try locally** — Use production-like local credentials to prove denied topic access. Trace from HTTP to consumer and check DLT replay audit. Distinguish local single-broker limits.
- **Explain it back** — Which failure modes need a multi-broker environment to verify?

<a id="t43"></a>

### 43 · Measure and improve

Seed realistic disposable tenants. Profile SQL indexes, pagination, request fan-out and common reads and writes. Record machine and workload.

- **Try locally** — Compare repeatable p95 samples with PRD starting targets of 500 ms reads and 800 ms writes. Record bottlenecks and rerun after a change.
- **Explain it back** — Why can median latency hide a slow board?

<a id="t44"></a>

### 44 · Prove a fresh install

Finish Compose profiles, migrations, seed scripts, CI, keyboard review, API inventory and a reproducible Phase 1 acceptance report.

- **Try locally** — Run a clean local setup. Register → verify → workspace → invite → project → issue → assign → comment → transition → board. Repeat with restarts and run all test layers.
- **Explain it back** — Can someone reproduce the result from the repository alone?

## Coverage of PRD §6

| Requirement | Implementation and proof |
|---|---|
| FR-001 registration, FR-002 authentication | 05–10, 41 |
| FR-003 workspace, FR-004 membership, FR-005 acceptance, FR-006 access | 11–14 |
| FR-007 project, FR-008 access, FR-009 configuration, FR-010 workflow | 20–27, 36 |
| FR-011 create, FR-012 number, FR-013 assignment, FR-014 edits | 28–31 |
| FR-015 transition, FR-016 comments, FR-017 history | 29, 31–33, 39 |
| FR-018 board, FR-019 search and filters | 30, 34–35, 38–40 |
| FR-020 isolation | 11–14, 20, 27–35, 41 |
| FR-021 event publication, FR-022 consumers, FR-023 observability | 04, 06, 11, 15–19, 42 |

The addenda also require workflow migration and recovery beyond the numbered features. Tasks 36–40 cover these explicitly. Tasks 41–44 collect release evidence. Track any unmet requirement in the acceptance report. A local pass alone does not establish deployment readiness.
