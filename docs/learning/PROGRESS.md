# Aekon • current state

[Roadmap](ROADMAP.md) · [Study process](README.md) · [Lesson template](lessons/TEMPLATE.md)

## Resume here

- **Next** — [AEK-004 · Cross a process boundary](ROADMAP.md#t04).
- **Last studied** — [AEK-003 · Generate one typed contract](lessons/03.md). Generation, repeatability and type checks passed. Run `npm.cmd run test:contracts` from the root to regenerate and check the bindings.
- **What works today** — Run `npm.cmd run dev:gateway` and `npm.cmd run dev:web` in separate terminals from the root. Open http://127.0.0.1:3010. Servers were stopped after verification.
- **Known limitation** — Docker Compose CLI is present. The Docker Desktop Linux engine pipe was unavailable during the check. No containers were started. Recheck before task 05. This does not block 01.
- **Next visible result** — The Gateway calls Identity over gRPC and reports readiness separately from liveness.

## Environment observations

From PowerShell in `C:\Dev\aekon`, repeat the read-only checks as needed. Observed versions are a snapshot, not project pins.

```powershell
node --version
npm.cmd --version
git --version
docker compose version
docker info --format '{{.ServerVersion}}'
```

Node v24.18.0 · npm 12.2.3 · Git 2.35.1.windows.2 · Compose v2.27.1-desktop.1 · Engine unavailable.

## Task ledger

**Ready** means next up. **Building** means in progress. **Blocked** needs a recorded reason and last passing check. **Verified** means the automated and manual checks have evidence and the lesson is written. **Studied** means Ahmed has reviewed the lesson or explicitly moved on. Keep the last verified task visible while studying. Link the evidence in the last column and update Resume here in the same change.

| Task | State | Evidence |
|---|---|---|
| [01 · Boot one NestJS Gateway](ROADMAP.md#t01) | Studied | [Lesson and test evidence](lessons/01.md) |
| [02 · Show reachability in Next.js](ROADMAP.md#t02) | Studied | [Lesson and test evidence](lessons/02.md) |
| [03 · Generate one typed contract](ROADMAP.md#t03) | Studied | [Lesson and test evidence](lessons/03.md) |
| [04 · Cross a process boundary](ROADMAP.md#t04) | Ready | — |
| [05 · Bring up one isolated database](ROADMAP.md#t05) | Planned | — |
| [06 · Register a user atomically](ROADMAP.md#t06) | Planned | — |
| [07 · Issue and verify access tokens](ROADMAP.md#t07) | Planned | — |
| [08 · Rotate and revoke a session](ROADMAP.md#t08) | Planned | — |
| [09 · Connect the account screens](ROADMAP.md#t09) | Planned | — |
| [10 · Verify email and recover an account](ROADMAP.md#t10) | Planned | — |
| [11 · Create a tenant](ROADMAP.md#t11) | Planned | — |
| [12 · Manage members](ROADMAP.md#t12) | Planned | — |
| [13 · Invite and accept](ROADMAP.md#t13) | Planned | — |
| [14 · Prove authorization freshness](ROADMAP.md#t14) | Planned | — |
| [15 · Start Kafka and define contracts](ROADMAP.md#t15) | Planned | — |
| [16 · Drain an outbox](ROADMAP.md#t16) | Planned | — |
| [17 · Consume exactly one local effect](ROADMAP.md#t17) | Planned | — |
| [18 · Recover poison messages](ROADMAP.md#t18) | Planned | — |
| [19 · Follow a distributed trace](ROADMAP.md#t19) | Planned | — |
| [20 · Model project policy](ROADMAP.md#t20) | Planned | — |
| [21 · Accept a create command](ROADMAP.md#t21) | Planned | — |
| [22 · Show pending and failed projects](ROADMAP.md#t22) | Planned | — |
| [23 · Build a state machine](ROADMAP.md#t23) | Planned | — |
| [24 · Create or replay the workflow](ROADMAP.md#t24) | Planned | — |
| [25 · Activate APP](ROADMAP.md#t25) | Planned | — |
| [26 · Recover provisioning](ROADMAP.md#t26) | Planned | — |
| [27 · Administer projects](ROADMAP.md#t27) | Planned | — |
| [28 · Prepare the Issue write path](ROADMAP.md#t28) | Planned | — |
| [29 · Commit APP-1](ROADMAP.md#t29) | Planned | — |
| [30 · Open and list issues](ROADMAP.md#t30) | Planned | — |
| [31 · Edit and assign](ROADMAP.md#t31) | Planned | — |
| [32 · Discuss an issue](ROADMAP.md#t32) | Planned | — |
| [33 · Validate and transition](ROADMAP.md#t33) | Planned | — |
| [34 · Render the board](ROADMAP.md#t34) | Planned | — |
| [35 · Move a card](ROADMAP.md#t35) | Planned | — |
| [36 · Edit an immutable workflow](ROADMAP.md#t36) | Planned | — |
| [37 · Preview migration](ROADMAP.md#t37) | Planned | — |
| [38 · Freeze and revalidate](ROADMAP.md#t38) | Planned | — |
| [39 · Move resumable batches](ROADMAP.md#t39) | Planned | — |
| [40 · Finish migration safely](ROADMAP.md#t40) | Planned | — |
| [41 · Rehearse isolation](ROADMAP.md#t41) | Planned | — |
| [42 · Exercise operations](ROADMAP.md#t42) | Planned | — |
| [43 · Measure and improve](ROADMAP.md#t43) | Planned | — |
| [44 · Prove a fresh install](ROADMAP.md#t44) | Planned | — |

## Study notes

Keep unresolved questions, decisions to revisit and any skipped exercise here. Record corrections in the lesson that introduced the concept.
