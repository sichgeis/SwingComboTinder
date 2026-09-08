# Existing-functionality stabilization

- Status: Done
- Approved: 2026-09-08
- Baseline: `c7c98d9d8a6545d092a282367888fa1dfb3afda5`, clean main.
- Goal: Keep existing workflows dependable during asynchronous saves and animations.

## Approved scope and acceptance

1. Studio saves confirm the submitted snapshot, preserve newer edits as dirty, reject overlapping submissions, and never apply a response to another editing context. Save + next advances only without newer unsaved edits.
2. Reset/new-session transitions invalidate old animation callbacks. Rapid actions cannot reapply decisions or stale Browse navigation to a new session.
3. npm, Task, and CI share checks including Studio JavaScript linting and Python maintenance tests. Reconcile completion status and multipart-contract documentation.
4. Focused regression tests, canonical checks, and local browser verification pass. Preserve bilingual cards, local state, Build/Browse gestures, source conflict handling, and explicit artwork promotion.

## Non-goals and authority

No new features, dependencies, providers, paid API calls, catalog cache, framework migration, or changes to production figure content. Repository instructions authorize direct main commits/pushes and automatic Pages publication; they take precedence over the generic upgrade skill's branch workflow. Do not monitor deployment routinely.

## Stages

1. Completed: Studio save coordination and regression coverage.
2. Completed: App action lifetime and regression coverage.
3. Completed: Shared validation and documentation reconciliation.

## Validation

Baseline: npm check passed (82 tests / 26 files and PWA build); 22 Python tests passed. Isolated source execution reproduced loss of typing during save and a decision applied after reset. Stage 1: npm check passed (88 tests / 27 files and PWA build). Six coordinator regressions cover typing, normalization, context switches, overlapping saves, and conflicts. Real isolated Studio browser validation with 1200 ms network latency preserved newer typing and stayed on Save + next; saving again persisted the new text and advanced. Temporary repository copy, no real content changes or image generation.

Stage 2: npm check passed (94 tests / 29 files). Real controller tests cover reset, rapid duplicates, language changes, mode changes, and Browse reset. Decisions/navigation persist immediately; cancelable timers finish presentation only. Real browser at 390 × 844 verified reset after decision, pointer swipe, Build/Browse switch, and preserved Browse back across navigation without horizontal overflow. Headless Chrome used focus emulation to permit animation frames.

Stage 3: final npm check passed under Node 22.17.1 (also verified under Node 26.8.1): 94 JavaScript/TypeScript tests in 29 files, 22 Python tests, Studio/app linting, strict TypeScript checks, and production PWA build. Python tests ran locally on Python 3.14.7; CI explicitly selects Python 3.11 and Node 22. Task dry-run resolves to the same npm check; ESLint negative probes confirmed no-undef checking on all three primary Studio modules. No package dependency changes.

Final integration review extended the editing-context guard through post-save refresh/preview awaits; clean live refreshes retain the same editing context. A real isolated Studio Save + next rerun passed on the final code. Reconciled the synchronization completion state, maintenance-draft dependency, multipart image[] contract, and current usage documentation.

## Limitations and deferred work

Browser checks used isolated local Headless Chrome (desktop Studio and 390 × 844 app) with focus emulation; no physical iOS/Android device, installation, or offline-update verification was repeated. Save tests used the real API in a temporary repository copy with deliberate network latency, without request mocking, production content edits, credentials, or paid requests. GitHub Pages is triggered by authorized main pushes; its remote workflow/public site is not monitored per repository instructions. Direct single-figure loading and broader architecture changes remain deferred.

## Blockers

None. Escalate only if required behavior falls outside this approved scope or an external constraint prevents safe progress.

## Next action

None; all approved acceptance checks passed.
