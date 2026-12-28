---
paths:
  - ".github/workflows/**"
---

# CI

- These workflows check; they never deploy or commit. Keep `permissions: contents: read`.
- One workflow per large game, copied from `skyhinge-build.yml`: path filters for `i18n/**`, the source and the bundle, then `npm ci`, typecheck, the game's headless tests if it has any, build, and a warning when the committed bundle differs.
- Use Node 24 where a package runs `.ts` files directly in Node.
