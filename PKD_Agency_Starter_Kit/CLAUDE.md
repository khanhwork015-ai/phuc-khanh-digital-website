# PKD Agency Rules — merge into existing CLAUDE.md / Antigravity project rules

- Read `docs/agency-kit/MASTER_PLAN.md` and the approved project artifacts. This kit is a proposal; actual PO-approved specs override it. Do not assume access or prior approvals.
- Preserve homepage, route, brand tokens and logo; audit source first. Never guess HEX, claims, client cases, metrics, or test results.
- Start in read-only/plan mode. Only edit paths assigned by ticket and only after dependencies are approved. Worktree per conflicting task; do not edit shared files concurrently. Never overwrite existing configuration or force push.
- Do not expose secrets/PII, use real customer data in tests, send real email/messages, change DNS, run production migrations, or deploy without explicit human approval. No permission bypass.
- Each task ends with handoff: ticket ID, base/head SHA, role/model actual, changes, commands and exit codes, evidence, known defects, blockers, next owner. Use NOT_RUN/BLOCKED for missing evidence.
- Four independent reviews of the same candidate SHA (creative, technical/security, QA/QC, VIP simulation) plus Data sign-off and actual PO approval; fix invalidates approvals for changed candidate. No self-approval. Stop on P0/P1. Do not claim synthetic VIP is human.
- Check available models/quota, use 2–3 READY tasks in parallel only if resources permit. No unapproved usage credits.
