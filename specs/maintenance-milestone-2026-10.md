# Maintenance milestone 2026-10

- Status: In progress
- Approved: 2026-10-21, user approved the assessment with “do it”.
- Goal: A clean, maintained milestone with no known npm audit findings.
- Baseline: main, `6f4a92e9da1e0a4f333dfd863ee3015eb55b7e62`; clean before work.

## Scope and constraints

Upgrade the mutually compatible stable build, lint, test and image packages; align local setup, Node types and CI on Node 24 LTS; remove the legacy CSV sibling-project transcript importer and its tests/tasks/current documentation. Preserve the URL/Studio transcript downloader. Update current documentation and commit coherent increments locally on main, following the repository agreement and user authorization. No pushes or deployments.

Preserve all 42 cards, bilingual copy, Build/Browse behavior, session storage, PWA behavior, image candidates, archived masters, research transcripts, migration package and historical backup. No provider/credential changes, new product features, paid requests or deletion of user data.

## Acceptance

- Reproducible `npm ci` on the pinned Node 24 LTS version.
- `npm audit` reports zero known vulnerabilities across the complete dependency tree.
- `npm run check` passes without weakening retained test assertions.
- Build/Browse, DE/EN, Studio content and image candidates work in a real browser; PWA production build and offline cache are checked.
- The legacy importer is removed while URL/Studio transcript workflows remain validated.
- Imported extra file checksums remain unchanged; tracked changes are reviewed and committed; no external publication occurs.

## Stages

1. Completed: Upgrade dependencies and align Node 24 LTS; validate automated checks and audit.
2. Completed: Remove legacy CSV import and reconcile current documentation; validate retained transcript tooling.
3. In progress: Verify app, Studio and PWA; record the milestone and final evidence.

## Baseline evidence

The migration validation passed 94 JS/TS tests and 22 Python tests, ESLint, strict type checks and the production PWA build. npm audit identified 13 affected packages (2 moderate, 9 high, 2 critical). Registry inspection found TypeScript 7 incompatible with the current typescript-eslint peer range (<6.1); use the latest supported TypeScript 6.0 release.

## Decisions and blockers

- Existing UI and architecture fit the application; no rewrite is needed.
- The user's no-push/no-deployment boundary overrides generic skill delivery defaults. The repository agreement keeps this sequential work on main.
- Vite 8 defaults to a newer browser baseline; explicitly retain the Vite 7 targets (Chrome/Edge 107, Firefox 104, Safari 16) to avoid silently dropping older phones. ESLint 10 required preserving the caught error as `cause` in teaching-pose recovery; no lint rules were disabled.
- No material blocker. If an advisory cannot be resolved within the compatible approved stack, document the evidence instead of suppressing it.

## Validation

- Automated: Node 24.22.0; Vite 8.3.5, Vitest 5.0.5, ESLint 10.13.0, TypeScript 6.0.3, sharp 0.35.5. `npm audit fix` resolved the remaining transitive issues; zero vulnerabilities. Upgraded `npm run check` passed 94 JS/TS and 22 Python tests, lint, strict type checks and PWA build.
- Cleanup: Removed only the legacy CSV importer, its 8 tests and 2 Task commands. All 14 retained downloader Python tests pass; Task discovery exposes the URL downloader. Current figure/transcript documentation now describes the supported workflows.
- Browser: Pending upgraded-stack app/Studio/PWA checks.

## Next action

Verify clean installation, app, Studio, PWA and imported asset checksums.
