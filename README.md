# Aekon

Aekon is a multi-tenant issue tracker for teams. The goal of Phase 1 is to let a team create a workspace, invite members, configure a project and move issues across a Kanban board with a reliable history of every change.

**Current stage** — Task 03 is complete. The Next.js web app checks the NestJS Gateway. Run `npm.cmd run test:contracts` to generate and type-check the Identity probe. [Read Lesson 03](docs/learning/lessons/03.md) · [Check the task ledger](docs/learning/PROGRESS.md).

## Run the Gateway

Use Node 24.18.0 and npm 12.2.3 from the repository root. On Windows PowerShell, use npm.cmd. No Docker services are needed.

```powershell
npm.cmd ci
npm.cmd run test:gateway
npm.cmd run dev:gateway
```

Open [GET /health/live](http://127.0.0.1:3100/health/live) or run `curl.exe -i http://127.0.0.1:3100/health/live` in another terminal. Expect HTTP 200 with `{"service":"api-gateway","status":"ok"}`. Stop with Ctrl+C. Set PORT before launch to change the port. Restart after source edits.

## Run the web app

Leave the Gateway running. In a second terminal at the repository root, run `npm.cmd run dev:web` and open [Aekon on port 3010](http://127.0.0.1:3010). Stop the Gateway and press **Check again**. Restart the Gateway and press **Retry**. The page checks on load and on demand.

Run `npm.cmd run test:web` for the production build and two Playwright tests. They use Chrome and ports 3200 and 3201. See [Lesson 02](docs/learning/lessons/02.md) for the network diagram, configuration and test instructions.

## Start here

1. Read the [learning process](docs/learning/README.md) to see how each change is built, tested and reviewed.
2. Explore the [eight milestones and 44 tasks](docs/learning/ROADMAP.md).
3. Study [Task 01 · Boot one NestJS Gateway](docs/learning/lessons/01.md) for the code walkthrough, test evidence and failure exercises.

## Planned architecture

```text
Next.js web app
    │ REST
    ▼
NestJS API Gateway
    ├── gRPC → Identity & Workspace  → identity_db
    ├── gRPC → Project               → project_db
    ├── gRPC → Workflow              → workflow_db
    └── gRPC → Issue                 → issue_db

Each domain service → transactional outbox → Kafka → consumers
```

Each domain service owns its PostgreSQL database and migrations. Services call each other over gRPC when they need an immediate result. For example, Project requests a default workflow and uses the reply to activate the project. Kafka carries events after the corresponding database changes commit.

The planned local stack uses TypeScript, React, Next.js, NestJS, PostgreSQL, Kafka in KRaft mode, Docker Compose and OpenTelemetry. Each milestone adds the dependencies it needs.

## Study and verification

Follow the [Git workflow](docs/learning/GIT_WORKFLOW.md) for task IDs, branch names, commit messages and squash merges.

Each task includes a local demonstration, a failure case, a recovery check and a study question. Record the commands and observed results in a [lesson](docs/learning/lessons/TEMPLATE.md), then update the [progress tracker](docs/learning/PROGRESS.md). A verified implementation and a completed study review are separate checkpoints.

## Phase 1 references

- [Product requirements and system specification · v4](docs/learning/references/Phase_1_PRD_and_System_Specification_v4_Kafka.docx)
- [Database ERD and architecture design · v4](docs/learning/references/Phase_1_Database_ERD_and_Architecture_Design_v4_Kafka.docx)
- [Interactive NestJS monorepo and gRPC guide](docs/learning/references/Aekon%20NestJS%20Monorepo%20Guide.html) — open the local HTML file in a browser.
