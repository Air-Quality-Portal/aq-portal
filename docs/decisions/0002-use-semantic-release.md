# 2. Use semantic-release for versioning and release notes

## Status

Proposed

## Context

This AQ Portal code-base has no version history, tags or changelog. We want to cut a versioned release with notes when we decide to ship, deploy exactly that release to production, and add no manual work to every PR.

Today `develop` deploys to the dev environment and `main` to production. `main` receives `develop` through merge-commit PRs, so its history has release merges that `develop` lacks, and it cannot simply be moved to a commit on `develop`.

Several constraints narrow the options:

- The `Air-Quality-Portal` org does not currently allow GitHub Actions to create pull requests. We should accept these least-privilege settings.
- Rulesets on `develop` and `main` require changes to land through pull requests, so a workflow cannot push commits to them with `GITHUB_TOKEN`.
- The repo may be transferred to another team, so the release process should not depend on complex org-owned GitHub Apps, personal tokens or org settings.
- PRs are squash-merged into `develop` with the PR title as the commit subject. Titles mostly follow conventional commits (`feat:`, `fix:`, `chore:`), but nothing enforces it (see PR #122 that was merged as `WIP: *`).
- The repo is pinned to Node 22 and pnpm 10.

We considered:

- **release-please** opens a release PR, which the org blocks. The workaround, a GitHub App or personal token, ties the repo to our current development org ([NASA-IMPACT](https://github.com/NASA-IMPACT/)) or to one person.
- **Changesets** with its `changesets/action` recipe also opens a PR. Used without the action, it needs a changeset file in every PR and a manual version step for each release.
- **pnpm's built-in versioning** (`pnpm change`, `pnpm version -r`) needs pnpm 12.23 or later. It is new, designed for workspaces that publish to a registry, and shares Changesets' manual steps.
- **semantic-release** runs with `GITHUB_TOKEN` on a branch we choose, pushes a tag and creates a GitHub Release. It opens no PR and pushes no commit.

## Decision

We will cut releases from `develop` with semantic-release, publishing release notes as GitHub Releases only, and ship a release by fast-forwarding a new `production` branch to its tag. `develop` deploys to dev and `production` deploys to production.

- [`.releaserc.json`](../../.releaserc.json) releases from `develop` with the commit-analyzer, release-notes-generator and github plugins. PR comments, failure issues and release labels are turned off, so the workflow needs only `contents: write`.
- [`.github/workflows/release.yml`](../../.github/workflows/release.yml) runs only when started from the Actions tab. It defaults to a dry run that previews the next version and notes; unchecking "dry run" cuts the release.
- `semantic-release` is pinned to `25.0.9`, because 26.x requires Node 26.
- `feat` produces a minor bump, `fix` and `perf` a patch, and a breaking change (`!` or a `BREAKING CHANGE:` footer) a major one. Other types produce no release.
- [`.github/workflows/pr-title.yml`](../../.github/workflows/pr-title.yml) checks that each PR title is a conventional commit, using `amannn/action-semantic-pull-request`. Its `conventional-title` check is required by the `develop` ruleset, so a release only ever reads conventional commits. Titles are checked before merge because a squash-merged commit on `develop` cannot be fixed afterwards without a force push.
- Versioning starts from a `v0.1.0` tag on `c71925d`, the `develop` commit with the same content as the Dec 7 release (#161), so the first release covers only work merged after it.
- `production` is created at the `v0.1.0` tag. Because it starts on a `develop` commit, it can always fast-forward to later releases, with no reconciling of histories.
- To ship, `production` is fast-forwarded to the release tag: `git push origin "vX.Y.Z^{commit}:refs/heads/production"`. A ruleset on `production` blocks force pushes and deletion, and limits who can push.
- Production deployments in Amplify move from `main` to `production`. `main` is no longer used for releases.

## Consequences

Releases are deliberate: nothing is released until someone runs the workflow, and nothing ships until someone moves `production`. There is no extra step per PR. Nothing needs reconfiguring if the repo is transferred.

Branch names match environments: `develop` is dev and `production` is production. The `production` branch always points to a commit identified by a semantic-release tag; it never receives PRs or merge commits; moving it is a manual push by someone its ruleset allows. This makes the intended production version directly discoverable and ensures production deployments use an explicitly versioned release. _Note: A release does not guarantee a successful deployment. Deployments can continue to be tracked via AWS Amplify's deployment history._

`main` is left behind at the Dec 7 release and should be archived, or kept read-only, so nobody mistakes it for production.

The changelog is the repo's GitHub Releases page; there is no committed `CHANGELOG.md`, because committing one back would need a bot that can bypass the branch rulesets. `package.json` `version` is not updated, so git tags are the version of record.

Every PR title must be a conventional commit before it can merge. Release notes are only as clear as those titles.

If the org later allows Actions to create PRs, or the rulesets allow a release bot to bypass them, we revisit this strategy and consider adding a dedicated `CHANGELOG.md`.
