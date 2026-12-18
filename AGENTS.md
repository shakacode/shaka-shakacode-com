# AGENTS.md

This repository builds the docs site for [Shaka](https://github.com/shakacode/shaka),
published at `shaka.shakacode.com`. The migration plan is in
[`plans/docusaurus-migration.md`](plans/docusaurus-migration.md).

## Docs ownership

- Canonical docs are written in `shakacode/shaka` under `docs/`. This repository
  only presents them. Do not add canonical docs content here.
- Docs sidebar order lives in `shakacode/shaka/docs/sidebars.json` and syncs with the pages.
- This repository owns the homepage, site-only pages, global navigation and footer,
  styling, and the transforms that prepare the synced docs.

## Homepage copy

The homepage (`prototypes/docusaurus/src/pages/index.tsx` and the components it
renders) restates upstream Shaka. Keep it in step:

- Check each claim against `shakacode/shaka` `main`: `README.md`,
  `docs/pr-verification.md`, and the merge policy in `docs/working-with-shaka.md`.
- When cutting copy, list each removed line in the PR. Before calling a line
  redundant, read the site PR that added it and check whether upstream still makes
  that point.
- A sample screenshot shows what the copy beside it promises. Recheck the pair
  whenever either one changes.

## Screenshot maintenance

For recurring PR-format screenshot updates, use
[refresh-pr-screenshots](.agents/skills/refresh-pr-screenshots/SKILL.md).

## Shaka configuration

Before acting on this repository's Shaka settings:

- Confirm the repository with `gh repo view --json owner,visibility,defaultBranchRef`. Where
  GitHub refuses GraphQL, use the trusted installed `shaka repo view OWNER/REPO` instead.
- Resolve the default branch to its current commit, `SHA`. Load and validate the
  settings with the trusted installed `shaka seam check --root . --ref SHA` command.
  Without `--ref`, the command grants no policy or merge authority.
- Run the fixed command paths it reports from the candidate checkout. Inspect any
  candidate change to those commands before running them, and never rebuild their
  behavior from prose.
- `shaka seam check --root . --local` checks the checkout's syntax only and grants
  no policy.

`AGENTS.md` keeps the boundaries only a person can set.

## Human-only boundaries

- Never push to `main`; every change goes through a PR.
- Secrets, Cloudflare settings, custom domains, and branch protection are set by a
  maintainer. Agents may say what to set but never handle secret values. The custom
  domain in `wrangler.toml` changes only through a PR the maintainer merges.
