# Aekon

Aekon is a multi-tenant issue tracker for teams. The goal of Phase 1 is to let a team create a workspace, invite members, configure a project and move issues across a Kanban board with a reliable history of every change.

**Current stage** — Planning and learning materials. The application has no runnable services or package manifests yet. [Check the task ledger](docs/learning/PROGRESS.md) for the latest verified behavior and next step.

## Start here

1. Read the [learning process](docs/learning/README.md) to see how each change is built, tested and reviewed.
2. Explore the [eight milestones and 44 tasks](docs/learning/ROADMAP.md).
3. Start with [Task 01 · Boot one NestJS Gateway](docs/learning/lessons/01.md). Its first target is a local HTTP response from `GET /health/live`. The commands in that brief are planned for implementation.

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

Each task includes a local demonstration, a failure case, a recovery check and a study question. Record the commands and observed results in a [lesson](docs/learning/lessons/TEMPLATE.md), then update the [progress tracker](docs/learning/PROGRESS.md). A verified implementation and a completed study review are separate checkpoints.

## Phase 1 references

- [Product requirements and system specification · v4](docs/learning/references/Phase_1_PRD_and_System_Specification_v4_Kafka.docx)
- [Database ERD and architecture design · v4](docs/learning/references/Phase_1_Database_ERD_and_Architecture_Design_v4_Kafka.docx)
- [Interactive NestJS monorepo and gRPC guide](docs/learning/references/Aekon%20NestJS%20Monorepo%20Guide.html) — open the local HTML file in a browser.
