# Maintenance milestone 2026-10

- Status: Done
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
3. Completed: Verify app, Studio and PWA; record the milestone and final evidence.

## Baseline evidence

The migration validation passed 94 JS/TS tests and 22 Python tests, ESLint, strict type checks and the production PWA build. npm audit identified 13 affected packages (2 moderate, 9 high, 2 critical). Registry inspection found TypeScript 7 incompatible with the current typescript-eslint peer range (<6.1); use the latest supported TypeScript 6.0 release.

## Decisions and blockers

- Existing UI and architecture fit the application; no rewrite is needed.
- The user's no-push/no-deployment boundary overrides generic skill delivery defaults. The repository agreement keeps this sequential work on main.
- Vite 8 defaults to a newer browser baseline; explicitly retain the Vite 7 targets (Chrome/Edge 107, Firefox 104, Safari 16) to avoid silently dropping older phones. ESLint 10 required preserving the caught error as `cause` in teaching-pose recovery; no lint rules were disabled.
- No material blocker. If an advisory cannot be resolved within the compatible approved stack, document the evidence instead of suppressing it.

## Validation

- Automated: Node 24.22.0; Vite 8.3.5, Vitest 5.0.5, ESLint 10.13.0, TypeScript 6.0.3, sharp 0.35.5. `npm audit fix` resolved the remaining transitive issues; zero vulnerabilities. Final clean `npm ci` and `npm run check` passed 94 JS/TS tests in 29 files, all 14 retained Python downloader tests, lint, strict type checks and PWA build. Final full-tree audit: 0 vulnerabilities. The previous 22 Python tests included 8 tests for the removed legacy importer.
- Cleanup: Removed only the legacy CSV importer, its 8 tests and 2 Task commands. All 14 retained downloader Python tests pass; Task discovery exposes the URL downloader. Current figure/transcript documentation now describes the supported workflows.
- Browser: Real local production preview and Studio in the in-app browser at 1280 × 720, with the app's constrained card layout. Verified all-style selection (42), German guide, English switch, keyboard Build decisions and persisted choice in Browse. Studio loaded 42 cards, Lindy Circle's English back preview, candidate list and full-size Tandem Charleston candidate. No content saves or image requests were made, and no data was mocked.
- PWA: Build generated the service worker and 56 precache entries. Stopped the preview server, reloaded the same app URL successfully, resumed saved progress and visually confirmed the next card image. This checks an unavailable app origin; no OS airplane-mode or physical-device installation test was performed.
- Images/data: All 42 production card WebPs decode at 600 × 900; all 121 Studio current/fallback/candidate image URLs returned HTTP 200. All 132 imported image/metadata extras retain their manifest checksums. No figure definitions, notes, transcripts or artwork were changed. All owned test servers/tabs were stopped/closed.
- Review: Final diff contains only the approved setup/dependency/legacy cleanup, one error-cause preservation adjustment and milestone documentation. No lint rules or retained test assertions were weakened.

## Delivery and limitations

- Local main commits: `ad88284` (approved contract), `ebe0565` (toolchain/security update), `b2a77fd` (legacy cleanup), followed by the final evidence commit.
- No push, deployment, release or tag was performed. Rollback baseline remains `6f4a92e9da1e0a4f333dfd863ee3015eb55b7e62`.
- TypeScript remains on the newest supported 6.0 line because typescript-eslint does not yet support 7. Workbox's upstream deprecated `glob`/`source-map` packages still produce install warnings; the full dependency audit is clean. npm also reports unconfigured install-script allowlisting for esbuild/fsevents; installation and all checks pass, and no global npm policy was changed.
- Private credentials and the existing local environment file were preserved. Studio checks explicitly selected OpenAI with empty keys; real image generation remains outside this milestone.

## Next action

None; milestone complete. Use `nvm use`, then the normal app/Studio commands. Publication remains a separate user decision.
