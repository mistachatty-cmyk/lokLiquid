<!-- LOK-DEPLOYMENT-APPROVAL:START -->
## Deployment approval - read on every visit

Eric's current rule (2026-11-29), for every AI: build and test, then ask for confirmation before deploying the finished batch. Read [../DEPLOYMENT_POLICY.md](../DEPLOYMENT_POLICY.md) before work and again before publishing. No production/preview deployments, promotions, release tags or publishing workflows without fresh, explicit approval for this batch. Earlier permission does not carry forward. "Continue", "push" and "merge" do not mean "deploy". Coordinate updates as a group; keep automatic deployments off. This rule supersedes older shipping instructions. This policy-only rollout authorizes GitHub notes/guards, not an app deployment.
<!-- LOK-DEPLOYMENT-APPROVAL:END -->

<!-- LOK-BEACON:START (managed by scripts/add-beacon.mjs in Lok-EcoSystsem) -->
**Beacon first (Eric, 2026-12-26, every AI):** before starting work, read `docs/BEACON.md` and make sure there is a place to write notes. If either is missing, set it up from [the template](https://github.com/mistachatty-cmyk/Lok-EcoSystsem/blob/main/docs/templates/BEACON.md) first; it is one short file. When you finish, update the card if something moved and leave a short handoff: done, not checked, open. **Bypass:** skip the setup when Eric says "skip setup", when something live is broken, or when your tool can't write files; do the work and leave one line saying it was skipped and why. Never put Eric's exact words, personal details about anyone, codes, passwords or private links in a repo or a card. Deployment approval and the usage guard still rule. Details: [LOKMESH.md](https://github.com/mistachatty-cmyk/Lok-EcoSystsem/blob/main/docs/LOKMESH.md).
<!-- LOK-BEACON:END -->
