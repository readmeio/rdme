# Maintainers

Releases publish to GitHub and npm from `main`. The `v9` branch is only for the 9.x maintenance line.

## Opening a release

Merging a pull request does not publish a new version. A change ships only when someone merges the release pull request, titled `build(release): vX.Y.Z`.

1. The pull request that should ship includes a changeset (`npx changeset`). The file records the bump (`patch`, `minor`, or `major`) and the changelog sentence.
2. After that pull request merges to `main`, the release workflow updates one open pull request titled `build(release): vX.Y.Z`, using the version that pull request will publish, and labels it `release`. When a later changeset bumps that staged version, the workflow renames the pull request. A pull request opened for `v11.0.0` is titled `build(release): v11.1.0` after a bump to 11.1.0. That pull request bumps `package.json` and `package-lock.json`, writes `CHANGELOG.md`, rebuilds `dist-gha` and the command docs, and deletes the consumed changeset files. New changelog entries are inserted above the first heading that starts with a version (`## 10.10.2`). Keep that shape. A heading like `## [10.10.2](...)` is ignored, and the entry would be written further down the file.
3. Merge that pull request when the release should go out. Every push checks whether npm already has the version in `package.json`. If it does not, that version is published from the commit that introduced it, through npm trusted publishing. A later push, including one whose only changeset is empty, does not replace that commit and does not skip the unpublished version. The workflow then pushes the `vX.Y.Z` tag and opens the GitHub release. If npm already has the version but that tag, the floating major tag, or the GitHub release is missing, a later run creates them. A retry after a failed tags job does not stop at "already on npm". A rerun of an older release does not move the floating major tag back onto that release.
4. The same workflow also pushes the unprefixed tag (`10.10.2` as well as `v10.10.2`) and moves the floating `v10` tag. GitHub Action users should pin `readmeio/rdme@v10`.

Dependency updates and other pull requests that should not release omit the changeset. `npx changeset --empty` records that the omission was intentional. An empty changeset does not open a version pull request on its own. It is removed the next time a release is versioned.

The workflow file must stay `.github/workflows/release.yml`. Trusted publishing is bound to that filename. The publish job is the only job with `id-token: write`. It must not set `NPM_TOKEN`, `NODE_AUTH_TOKEN`, or `registry-url` on `actions/setup-node`, and it must not use a GitHub Environment. Provenance is attached automatically.

`@changesets/cli` requires Node 22.11 or newer. The release workflow runs on Node 24. The current Node 24 release ships npm 11.5.1 or newer, which trusted publishing requires. The package requires Node 22.19 or newer.

After a publish, confirm the version was published by GitHub Actions:

```sh
npm view rdme@<version> --json
```

`_npmUser.name` should be `GitHub Actions`, and `dist.attestations` should be present.

You can still edit the GitHub release notes after they are created.

## 9.x

`v9` keeps publishing with semantic-release until this workflow, `.changeset/config.json`, and `bin/publish.js` are on that branch. Cherry-pick those release files onto `v9` when 9.x should move to changesets. Do not merge `main` into `v9`.

After that, fixes that do not call the ReadMe API can be released to the 9.x line.

1. Cherry-pick the commit from `main` onto a branch based on `v9`.
2. Add a changeset. Use `patch` or `minor` only. A major bump fails the publish job.
3. Open the pull request against `v9`.
4. Merge the release pull request that the workflow opens against `v9`.

That publish uses `npm publish --tag release-v9`. Publishing 9.x without that tag would move `latest` backwards. `v9` is a branch name, so the floating major tag is not moved for these releases.

## After this cutover

These steps are repository settings, not code. Do them in this order.

1. Merge this change to `main`. That push opens the release pull request. Merging it is the first stable publish from this workflow.
2. Make `main` the default branch.
3. After the first stable publish from this workflow, remove the leftover npm dist-tag with `npm dist-tag rm rdme next`. That needs **Allow npm dist-tag** on the trusted publisher. Tell anyone still installing `rdme@next` to install `rdme` with no tag.
4. When a published version shows a trusted publisher, delete the `NPM_TOKEN` secret and set the package's publishing access to require two-factor authentication and disallow tokens.
