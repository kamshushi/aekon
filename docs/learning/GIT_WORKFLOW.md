# Aekon Git workflow

[Roadmap](ROADMAP.md) · [Current task](PROGRESS.md) · [Learning process](README.md)

Use one branch per roadmap task. Keep related work together even when it takes several commits. After review, squash the branch into one checkpoint on `main`.

## Naming

Convert the roadmap number to a stable, three-digit ID. Task 01 becomes `AEK-001`. Keep that ID across implementation, testing and documentation. A smaller exercise within the task keeps the parent ID.

| Item | Format | Example |
|---|---|---|
| Branch | `<type>/<task-id>-<short-description>` | `feat/AEK-002-nextjs-gateway-connectivity` |
| Commit | `[<task-id>] <type>(<scope>): <description>` | `[AEK-002] feat(web): display gateway connectivity status` |
| Pull request | `[<task-id>] <summary>` | `[AEK-002] Implement Next.js gateway connectivity` |

Choose the branch type for the overall task. Use lowercase hyphenated descriptions and uppercase task IDs. Start each commit subject with the bracketed ID, use an imperative verb and omit the trailing period. Add a blank line before any longer explanation. This task-first variant of Conventional Commits needs a custom parser if we automate commit linting.

Use `feat` for new behavior, `fix` for bug fixes, `test` for tests, `docs` for documentation, `refactor` for behavior-preserving changes, `perf` for performance, `build` for build tooling, `ci` for pipelines and `chore` for maintenance. Scope names identify the affected area, such as `gateway`, `web`, `identity`, `project`, `workflow`, `issue`, `contracts`, `infra` or `learning`.

## Work through a task

1. Check the working tree. Finish or set aside unrelated work before switching branches. Start from an up-to-date main.

   ```powershell
   git status --short --branch
   git switch main
   git pull --ff-only origin main
   git switch -c feat/AEK-002-nextjs-gateway-connectivity
   ```

2. Run the task tests and local demo. Stage only the intended files. Review the staged diff, especially configuration, logs and credentials. For example, once the web app exists, a focused commit might look like this.

   ```powershell
   git add -- apps/web
   git diff --cached --check
   git diff --cached
   git commit -m "[AEK-002] feat(web): display gateway connectivity status"
   ```

   Include any related root manifest and lockfile changes when dependencies change. Repeat for other focused changes. Examples include `[AEK-002] test(web): cover offline and retry states` and `[AEK-002] docs(learning): explain the browser request lifecycle`.

3. Write the lesson and update the ledger. Record actual results, recovery steps and what remains. Mark a tested task Verified, then Studied after review. Check the full branch diff before publishing.

   ```powershell
   git status --short --branch
   git diff --stat origin/main...HEAD
   git push -u origin feat/AEK-002-nextjs-gateway-connectivity
   ```

4. Open a pull request into main. Include the behavior, tests, manual reproduction, limitations and lesson link. Review the changes and checks. Choose **Squash and merge**. Edit the final subject to match the commit format, including the task ID at the very beginning. Use the body to summarize the changes and evidence.

5. Refresh local main and verify the checkpoint.

   ```powershell
   git switch main
   git pull --ff-only origin main
   git log -1 --oneline
   ```

## Revisit a lesson

Find the checkpoint by its ID on main. Use the resulting hash to inspect the files and lesson together.

```powershell
git log main --oneline --fixed-strings --grep="[AEK-001]"
```

For AEK-001 the requested delivery is a local squash followed by a direct push to main. Future tasks use the pull request flow above unless explicitly agreed otherwise.
