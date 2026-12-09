# Working on Swing Thing

Swing Thing is Christian's phone-first, offline-capable Swing vocabulary refresher: a
Vite/TypeScript PWA published to GitHub Pages, its self-contained figure packages, and a
local Dance Card Studio for content and artwork.

## Start a task

Read [README](README.md) for orientation and [GOALS](GOALS.md) for what Swing Thing is
for and how we weigh simplicity. For figure content or artwork also read
[figures/README.md](figures/README.md), the
[card-back style guide](figures/CARD_BACK_STYLE_GUIDE.md) and
[image-generation/IMAGE_STUDIO.md](image-generation/IMAGE_STUDIO.md). Use the GitHub
issue, the source code and the tests to establish intended behavior. Check Git status
and preserve unrelated changes.

## Code, tests, and documentation

Most code changes do not need a documentation change; the source code and tests are the
source of truth.

- **Goals:** [GOALS.md](GOALS.md) is the yardstick for changes and trade-offs. Change it only with Christian's explicit approval of the exact text.
- **Behavior changes:** Express intended behavior in code and focused tests. Implement the smallest usable slice.
- **Optional docs (create only when warranted — never as empty placeholders):**
  - `docs/decisions.md`: Create or update only when Christian explicitly settles a non-obvious architectural or product guardrail where someone reading the code and tests could otherwise guess wrong, re-litigate the choice, or try to "fix" an intentional constraint (2–4 lines, current state only; link to enforcing source files and relevant issue/PR; rewrite or remove in place when changed — never append).
  - `docs/architecture.md`: Create only when real system or security boundaries outgrow the architecture list in the README and warrant a concise map with links into the code.
  - `docs/operations.md`: Create only when deployment, rollback or diagnostics become more than the automatic Pages workflow.
- **No process ballast in Git:** Do not commit per-feature prose specs, `FEATURES.md`, field/method enumerations, narrated control flow, implementation plans, research notes or run logs. The GitHub issue and pull request carry plans, progress, decisions and sanitized evidence. The last spec-driven state is tagged `pre-lean-balance`.
- **Inline comments:** Default to no comment. Write 1–4 lines only for a constraint, external quirk or invariant the code cannot show.
- **Language:** Code and documentation in English; the app and its card copy are German-first with complete English.

## Guardrails

- **Paid image generation only on request:** `task images:generate` and Studio generation call a paid provider with local credentials. Run them only on Christian's explicit instruction, never as validation; use `task images:plan` (dry run) or the tests instead.
- **Only promoted artwork is versioned:** Of generated images, commit only `figures/<style>/<id>/generated/current.png`. Candidates, run metadata, archived masters and `.env` stay local (enforced by `.gitignore`).

## Issues, PRs, and releases

- **Issues:** Use GitHub issues for parked ideas, bugs, multi-step work or open decisions. Small, clear one-shot changes do not need an issue. Close linked issues via `Closes #N`. No Jira references.
- **Branches and PRs:** Work on a branch and open a pull request against `main` with a short summary of what changed, why, and what was verified (or skipped). Squash-merge keeps `main` linear.
- **End-to-end delivery (default):** A requested software or content change is delivered end-to-end unless Christian explicitly asks to stop at the PR: implement with focused tests, run the local checks, open the PR, run an independent code review (another model or a fresh coding-agent pass), fix real findings, re-run the checks, and squash-merge to `main`. Also stop at the PR when Christian holds a change back, when a missing decision needs his input, or when the change adds a dependency, switches the image provider, or deletes figure packages, content or artwork — every merge goes live.
- **Releases (direct rollout):** Every push to `main` runs `npm run check` in GitHub Actions and, if it passes, publishes `dist/` to GitHub Pages; the installed PWA picks up the new version automatically. A squash-merge is therefore a release. There are no release tags. Do not monitor the workflow routinely; if a deployment failure is reported, fix it through a normal PR.

## Verify

Run `npm run check` (or `task check`) before opening a pull request: lint, strict type
checks, JS/TS and Python tests, and the production build. Gestures, responsive layout,
PWA installation and Studio interactions may need a manual browser check; report it
honestly when skipped. Never claim an unrun check passed.

## Privacy and secrets

Never commit secrets, `.env` files, API keys, dependencies, `dist/`, caches or unpromoted
image output. Deck progress stays in the browser; the app has no backend.
