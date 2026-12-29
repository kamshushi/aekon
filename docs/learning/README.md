# Aekon

**A learning project for a full-stack developer.** Build a multi-tenant issue tracker one observable behavior at a time.

[Resume the current task](PROGRESS.md) · [Explore all eight milestones](ROADMAP.md) · [Start task 01](lessons/01.md)

## Work in small, complete steps

Use the [Git workflow](GIT_WORKFLOW.md) for each task. Keep its ID across code, tests, lessons and review. The squash commit on main is the checkpoint for revisiting that lesson.

Begin with a browser that can tell whether the Gateway is reachable. Add a real internal gRPC call, watch it fail and inspect the logs. Then give Identity a database. This order makes it possible to explain one network or persistence boundary at a time.

Use one long-lived repository with a local Git checkpoint for each verified task once implementation begins. Keep explanations, test evidence and code together. Select a task by ID even when starting a fresh chat. Use the progress ledger as the source of truth for status. Each lesson preserves the state at its own checkpoint. When revisiting an older checkpoint, use a separate worktree and isolated data so the current database stays intact.

### A session with a clear stopping point

1. **Predict.** Read the task and reproduce the previous demo. Sketch the request path or data change. Predict one failure.
2. **Build.** Explain the smallest design choice. Implement one behavior with focused tests. Review the diff in execution order. If the task grows, stop at a runnable subtask.
3. **Observe.** Run the automated check. Try the user-facing operation from a browser or terminal. Break one assumption in disposable local data. Recover and rerun. Capture expected and actual results separately.
4. **Document.** Complete a [lesson](lessons/TEMPLATE.md) using actual paths, commands, evidence, decisions, limitations and the new working state. Include a diagram when a process or transaction boundary changes. Update [progress](PROGRESS.md) with the checkpoint and next action.
5. **Study.** Stop after the task. Explain it in your own words, change one input and predict the result. Keep any questions with the lesson. Begin the next task when you choose to move on.

If a check fails, leave the task Building or Blocked. Record the failure, what remains usable and the smallest next diagnostic. Do not mark unrun exercises as passed. Use local test accounts, redact tokens and secrets, and keep the local reset procedure confined to disposable fixtures.

### Reusable request for a new chat

> Open the aekon project root. Read docs/learning/README.md, docs/learning/PROGRESS.md, the selected task in docs/learning/ROADMAP.md and its cited v4 sections. Work on the current task only. Teach the fundamental idea first. Implement and run the smallest local demo plus success and failure tests. Explain the diff in execution order, write the lesson and update the ledger. End with a hands-on experiment and a question for me. Stop there so I can study.

## Design and scope

The local planning baseline is the v4 [PRD](references/Phase_1_PRD_and_System_Specification_v4_Kafka.docx) and [architecture and ERD](references/Phase_1_Database_ERD_and_Architecture_Design_v4_Kafka.docx), including their decision addenda. The [interactive guide](references/Aekon%20NestJS%20Monorepo%20Guide.html) is for study. These reference copies live in docs/learning/references. Keep the active roadmap, lessons and progress in docs/learning. Review the relevant source sections before each milestone.

- Keep NestJS Gateway plus four independently runnable domain apps. Next.js talks REST to the Gateway. Use gRPC for immediate results and Kafka for committed events. Each domain service owns its migrations, credentials and PostgreSQL database.
- Follow PRD §20 with two teaching adjustments. Introduce the browser and Gateway early, and implement retry, access and failure checks when their first real feature arrives. Provisioning uses a real Workflow handler before the Project worker depends on it.
- Suggested implementation choices are npm workspaces, a Nest workspace for backend apps, a separate web package in the repository, strict TypeScript, Prisma per owner plus parameterized SQL where locks matter, and protoc with ts-proto. Confirm compatibility as each choice becomes relevant. Keep one editable proto tree at the root. Generate bindings in libs/contracts/generated/.
- Repeat the same story throughout. Maya owns Alpha. Omar joins as a member. A third account owns Beta. Both tenants may have APP-1. Use these fixtures to explain isolation, permissions and concurrent edits.
- Defer sprint planning, custom fields, visual workflow design, integrations, event sourcing and the rest of PRD §3.2. Local evidence and the production deployment checklist are separate.

## Decisions to record when their task arrives

| When | What needs a decision |
|---|---|
| 01–04 | Pin runtime and package versions. Choose paths, ports, liveness and readiness contracts, and a local service identity model. Replace or retire the teaching probe after real RPCs arrive. |
| 06, 11, 13, 28 | Specify command receipt storage, key scope, normalized payload, retention and replay semantics for retryable creates. The project receipt and Workflow receipt are already separate in v4. An issue number or event receipt cannot deduplicate an HTTP retry. |
| 08–13, 27, 32, 36–40 | The initial endpoint table is partial. Define missing verification, session, member, configuration, comment and migration APIs before implementing each feature. |
| 17 | Choose a real projection only if a product need exists. The first consumer can be a test fixture. Workflow activation follows the gRPC reply. The event catalog’s possible Project consumer needs its own purpose. |
| 20 | Record role precedence and the workspace permission for creating projects in a tested permission matrix. Keep the audited admin exception separate from participation. |
| 38–40 | Spell out gate, epoch, batch receipt and recovery migrations in the owning services before running the migration race tests. |
