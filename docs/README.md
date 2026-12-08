# Documentation

This directory contains documentation for the Air Quality (AIR4US) Portal, including architecture decisions, development workflows, and operational guidance.

## Contents

- [`decisions/`](./decisions/): Architecture Decision Records (ADRs) documenting significant technical decisions and their rationale.

## Architecture Decision Records

Significant architectural and technical decisions are documented as ADRs in [`decisions/`](./decisions/).

Each ADR records the context, decision, and consequences of a particular design choice. ADRs are retained as a historical record, including when a decision is superseded.

See [`decisions/`](./decisions/) for the complete decision history.

## Releases

The project uses [semantic-release](https://semantic-release.org/) to automate versioning and generate release notes from conventional commits merged into `develop`.

Releases and production deployments are separate operations:

1. A release creates a Git tag and a corresponding GitHub Release with generated release notes.
2. A production deployment promotes a specific release by moving the `production` branch to the commit identified by its tag.

_Creating a release does not automatically deploy it to production._

### Source of truth

| Concern                     | Source of truth                 |
| --------------------------- | ------------------------------- |
| Development code            | `develop` branch                |
| Production code             | `production` branch             |
| Version history             | Git tags (`vX.Y.Z`)             |
| Release notes               | GitHub Releases                 |
| Intended production version | `production` branch HEAD        |
| Actual deployment status    | AWS Amplify deployment history  |
| Release automation          | `.github/workflows/release.yml` |

### Cutting a release

Releases are initiated manually when the team decides a new version is ready.

1. Navigate to **Actions → release** in GitHub.
2. Select **Run workflow** on the `develop` branch.
3. Leave **dry run** enabled and run the workflow to preview the proposed version and release notes.
4. Review the output. Confirm that the proposed version and notes accurately reflect the changes since the previous release.
5. Run the workflow again with **dry run** disabled to publish the release.
6. Verify that the corresponding Git tag and GitHub Release were created successfully.

The release version is determined from [conventional commits](https://www.conventionalcommits.org/en/v1.0.0/) since the previous release:

- `feat:` — minor version increment
- `fix:` and `perf:` — patch version increment
- Breaking changes (`!`) — major version increment
- Other commit types — no release

PR titles must follow conventional commit syntax because squash-merged PR titles become commit subjects on `develop`.

### Promoting a release to production

Once a release is ready for production:

1. Identify the release tag to deploy (for example, `v1.2.0`).
2. Verify that the corresponding GitHub Release contains the expected changes.
3. Fast-forward the `production` branch to the release tag:

   ```bash
   git fetch origin --tags
   git push origin "v1.2.0^{commit}:refs/heads/production"
   ```

   Replace `v1.2.0` with the desired release tag.

4. Verify that the `production` branch points to the intended release:

   ```bash
   git describe --tags --exact-match origin/production
   ```

5. Verify that AWS Amplify successfully deployed the new version to production.

The `production` branch must only move forward to an existing release tag. Do not merge `develop` into `production` or force-push the branch.

### Current production version

The intended production version can be identified at any time with:

```bash
git fetch origin --tags
git describe --tags --exact-match origin/production
```

AWS Amplify deployment history remains the authoritative record of which version was successfully deployed and when.

### Related decisions

- [use-semantic-release](./decisions/0002-use-semantic-release.md) for versioning and release notes
