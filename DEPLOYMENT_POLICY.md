# Deployment approval: shared delivery standard

Owner: Eric. Effective 2026-11-29. Applies to Claude, ChatGPT/Codex, Gemini, Copilot, Cursor, other agents, scripts and release automation across these projects.

## Read on every visit

Read this file before work, before any source publication, and again after building/testing. Agent entry files link here. This is an approved design and delivery standard, not a proposal. It supersedes older automatic shipping instructions and any assumption of standing deployment permission.

## Build first, then ask

1. Build, improve and test locally. Keep the existing quality checks and record what was actually verified.
2. When the work is ready, summarize the affected repositories/revisions, completed changes, checks, remaining issues and proposed update notes. Keep a pending release batch so related updates can ship together.
3. Stop before deployment and ask Eric to confirm that specific finished batch and its target environments. Wait for his answer. Never infer approval from silence.
4. Deploy only the repositories/revisions and environments Eric explicitly approves. Approval for an earlier release is consumed by that release; it does not authorize later work. Ask again after completing each new batch.

"Continue", "go", "build", "implement", "push" and "merge" are not deployment approval. An earlier request to deploy, a passing test suite, an unfinished release plan, a preview URL request or a tag is not fresh approval for this batch. This clarification is Eric's current instruction even if an older task allowed autonomous publishing.

## What needs deployment confirmation

Production and hosted preview deployments, promotions, redeploys, deploy hooks, manually dispatched release workflows, backend/function/database releases, store/package releases and any action that spends hosting build/deployment quota need confirmation. Do not add a release-trigger tag, re-enable publishing automation, remove deployment guards, change paid plans or retry a quota failure to get around the hold.

GitHub source synchronization is a separate action. Push/merge only when the user authorizes it and automatic deployment is confirmed off. Otherwise keep the finished work locally or pending for the coordinated batch. This policy rollout authorizes publishing these notes and deployment guards to GitHub; it does not authorize an application deployment.

## Automatic deployment guards

Vercel Git deployments must remain disabled with `git.deploymentEnabled: false` in the active project configuration. Preview deployments are held at the linked Vercel projects, with an ignored-build fallback. Publishing workflows are paused where present. Do not rely on a commit message containing a release tag as permission. Preserve these holds until Eric confirms a concrete release and the approved release method.

After confirmation, prefer one intentional release per approved project using the verified team, project, revision and environment. Preserve the automatic Git hold, use the approved manual release path, and verify its real deployment result. Record remaining limits honestly. Existing live sites stay online while releases are held.

## Batch handoff

Before asking for release confirmation, provide: repositories/revisions ready; changes and grouped update notes; test results and visual/device gaps; deployment targets; and any remaining prerequisites. After an approved release, record the actual URLs/revisions/status. Do not claim that local work or a GitHub push is deployed.
