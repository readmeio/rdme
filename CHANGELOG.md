## 12.1.0

### Minor Changes

- [#1592](https://github.com/readmeio/rdme/pull/1592) [`6fa782f`](https://github.com/readmeio/rdme/commit/6fa782f587a02c03ae250d7ad3b5588224f709ba) - New `rdme pages upload` and `rdme pages export` commands work with any section of your project, including guide and reference sections you have added. Pick the section with `--section` (e.g., `rdme pages upload ./tutorials --section=tutorials`).

### Patch Changes

- [#1597](https://github.com/readmeio/rdme/pull/1597) [`0f29780`](https://github.com/readmeio/rdme/commit/0f2978053ffbb1412f4dde2c6e8f73e0a765b53c) - chore(deps-dev): bump http-cache-semantics from 4.2.0 to 4.3.0

- [#1598](https://github.com/readmeio/rdme/pull/1598) [`a3058f8`](https://github.com/readmeio/rdme/commit/a3058f8ca3b22270fb25ebdf3e677a0570d7a1f7) - A few fixes for `rdme pages upload` and `rdme pages export`:
  
  - `rdme pages upload` now stops with one clear error when `--section` doesn't match a section in your project, instead of failing on every file.
  - When uploading to a guide section, frontmatter is now checked against what guide pages accept, so reference-only attributes like `api` get caught before anything is uploaded.
  - Legacy `category` and `parentDoc` IDs that get autofixed during `rdme pages upload` now point at the section you're uploading to.
  - `rdme pages export` no longer writes `api_config` into frontmatter, which `rdme pages upload` would then reject.

- [#1593](https://github.com/readmeio/rdme/pull/1593) [`81a4412`](https://github.com/readmeio/rdme/commit/81a44126de278ba43239464f3912caf4b1541168) - `rdme docs upload` and `rdme reference upload` now accept the `should_cascade_visibility` frontmatter attribute, following an update to the bundled ReadMe API definition.

## 12.0.0

### Major Changes

- [#1590](https://github.com/readmeio/rdme/pull/1590) [`672c7bf`](https://github.com/readmeio/rdme/commit/672c7bfae5284155c5c9a1966d8a49af67380b6d) - Local `$ref`s can only read files in the working directory, or in the spec's own directory when that file is elsewhere. URL specs can no longer read local files.

### Patch Changes

- [#1584](https://github.com/readmeio/rdme/pull/1584) [`2803610`](https://github.com/readmeio/rdme/commit/280361005dfa6d093820b10ab376f30b2d1f0d75) - `npx create @readme` is no longer supported.

- [#1589](https://github.com/readmeio/rdme/pull/1589) [`9c191e3`](https://github.com/readmeio/rdme/commit/9c191e3da0428bf5bf9c26b7da829da65d2722be) - chore(deps-dev): bump nock from 14.0.17 to 15.0.7

- [#1587](https://github.com/readmeio/rdme/pull/1587) [`93e2d1f`](https://github.com/readmeio/rdme/commit/93e2d1fbf0f6a6552aa743f0cdf89e29cfcc44d0) - Update `undici` to 6.29.1 so API requests use the patched HTTP client.

- [#1588](https://github.com/readmeio/rdme/pull/1588) [`e5c1ca6`](https://github.com/readmeio/rdme/commit/e5c1ca65446abaccd31aaf6934a28dd7683ac2fa) - chore(deps-dev): bump the minor-development-deps group with 3 updates

## 11.0.1

### Patch Changes

- [#1566](https://github.com/readmeio/rdme/pull/1566) [`4eaca0e`](https://github.com/readmeio/rdme/commit/4eaca0ee01f8dfa5e7643efb94cee6b6dc3e3f48) - chore(deps-dev): bump the minor-development-deps group across 1 directory with 9 updates

- [#1568](https://github.com/readmeio/rdme/pull/1568) [`ada655c`](https://github.com/readmeio/rdme/commit/ada655ceb802771da6559e79f0762ab7fb906430) - chore(deps): bump ora from 9.4.1 to 10.0.0

- [#1569](https://github.com/readmeio/rdme/pull/1569) [`64c5b68`](https://github.com/readmeio/rdme/commit/64c5b684d4d52c7eb92f1d4190baa2cc99cb3fa5) - chore(deps-dev): bump @readme/oas-examples from 8.2.2 to 9.0.0

- [#1582](https://github.com/readmeio/rdme/pull/1582) [`a6b5c9f`](https://github.com/readmeio/rdme/commit/a6b5c9fbdad4cb0a22a22a73239812953e540705) - Update `oclif` dependencies to their latest releases.

- [#1576](https://github.com/readmeio/rdme/pull/1576) [`a528c5f`](https://github.com/readmeio/rdme/commit/a528c5fdc81d543b8f49ceb570d7ecb68faa1567) - chore(deps-dev): bump cross-spawn from 7.0.6 to 7.1.2

- [#1577](https://github.com/readmeio/rdme/pull/1577) [`3f4cc54`](https://github.com/readmeio/rdme/commit/3f4cc548b38983514e1b49515016cb96d84a9061) - chore(deps): bump the minor-production-deps group across 1 directory with 6 updates

## 11.0.0

### Major Changes

- [#1560](https://github.com/readmeio/rdme/pull/1560) [`b409fd9`](https://github.com/readmeio/rdme/commit/b409fd9ab275db3ef6f374b875e237dc488450ed) - Drop support for Node.js 20. Node.js 22.19 or newer is required.

### Minor Changes

- [#1561](https://github.com/readmeio/rdme/pull/1561) [`cc8861f`](https://github.com/readmeio/rdme/commit/cc8861f2a06ed6f2c7023d2e38a1e3694c76d7a9) - Bump OpenAPI tooling to resolve `$id` bundling issues.

### Patch Changes

- [#1560](https://github.com/readmeio/rdme/pull/1560) [`b409fd9`](https://github.com/readmeio/rdme/commit/b409fd9ab275db3ef6f374b875e237dc488450ed) - Migrating release process from Semantic Release to Changesets.

## 10.10.2

[Compare with v10.10.1](https://github.com/readmeio/rdme/compare/v10.10.1...v10.10.2) (2026-12-01)


### Bug Fixes

* stop upload path segments from retargeting API requests ([#1557](https://github.com/readmeio/rdme/issues/1557)) ([f35a295](https://github.com/readmeio/rdme/commit/f35a295571ca5d5f3ec22df33c98d6ddba5f003d))

## 10.10.2-next.1

[Compare with v10.10.1](https://github.com/readmeio/rdme/compare/v10.10.1...v10.10.2-next.1) (2026-11-11)


### Bug Fixes

* stop upload path segments from retargeting API requests ([#1557](https://github.com/readmeio/rdme/issues/1557)) ([f35a295](https://github.com/readmeio/rdme/commit/f35a295571ca5d5f3ec22df33c98d6ddba5f003d))

## [10.10.1-next.2](https://github.com/readmeio/rdme/compare/v10.10.1-next.1...v10.10.1-next.2) (2026-11-11)


### Bug Fixes

* stop upload path segments from retargeting API requests ([#1557](https://github.com/readmeio/rdme/issues/1557)) ([f35a295](https://github.com/readmeio/rdme/commit/f35a295571ca5d5f3ec22df33c98d6ddba5f003d))

## [10.10.1-next.1](https://github.com/readmeio/rdme/compare/v10.10.0...v10.10.1-next.1) (2026-11-10)
## [10.10.1](https://github.com/readmeio/rdme/compare/v10.10.0...v10.10.1) (2026-11-10)


### Bug Fixes

* **gha:** github actions logging output ([#1556](https://github.com/readmeio/rdme/issues/1556)) ([70f70f0](https://github.com/readmeio/rdme/commit/70f70f0a543216a140374de5691d5f22b4ddfa8a))

# [10.10.0](https://github.com/readmeio/rdme/compare/v10.9.6...v10.10.0) (2026-11-01)


### Bug Fixes

* Disable javascript execution in 2nd frontmatter ([#1518](https://github.com/readmeio/rdme/issues/1518)) ([922cbde](https://github.com/readmeio/rdme/commit/922cbde6877dc82b610cd787a049d49be851b821))
* empty commit to force a release ([779c812](https://github.com/readmeio/rdme/commit/779c812f8a92dc5ce63cb168d9631f7ed5af2a63))
* **export:** honor --docs-only when skipping empty pages ([#1523](https://github.com/readmeio/rdme/issues/1523)) ([2c89dec](https://github.com/readmeio/rdme/commit/2c89dec88f60a329ba98189724b4ae1076b5e0e8))
* issue where child pages could be uploaded before their parents ([#1554](https://github.com/readmeio/rdme/issues/1554)) ([8ad0fd2](https://github.com/readmeio/rdme/commit/8ad0fd200f78a84288c8e821c7ece68280bb9771))
* **openapi:** treat pending uploads as accepted ([#1515](https://github.com/readmeio/rdme/issues/1515)) ([757950c](https://github.com/readmeio/rdme/commit/757950ce49652bd36a95c4cdf04b757b28a907a1))


### Features

* **glossary:** add upload and export commands ([#1533](https://github.com/readmeio/rdme/issues/1533)) ([2b49b61](https://github.com/readmeio/rdme/commit/2b49b61db32aedd0547356697bc567516b78f911))
* **openapi:** add configurable upload timeout ([#1516](https://github.com/readmeio/rdme/issues/1516)) ([8c44efe](https://github.com/readmeio/rdme/commit/8c44efe12a399a4088edb289d810e5a20d60028f))
* **openapi:** surface target project in upload output ([#1520](https://github.com/readmeio/rdme/issues/1520)) ([53579cc](https://github.com/readmeio/rdme/commit/53579ccd931b66628ac1dc7debad168d50aa221b))

# [10.10.0-next.6](https://github.com/readmeio/rdme/compare/v10.10.0-next.5...v10.10.0-next.6) (2026-11-01)


### Bug Fixes

* issue where child pages could be uploaded before their parents ([#1554](https://github.com/readmeio/rdme/issues/1554)) ([8ad0fd2](https://github.com/readmeio/rdme/commit/8ad0fd200f78a84288c8e821c7ece68280bb9771))

# [10.10.0-next.5](https://github.com/readmeio/rdme/compare/v10.10.0-next.4...v10.10.0-next.5) (2026-10-31)


### Features

* **glossary:** add upload and export commands ([#1533](https://github.com/readmeio/rdme/issues/1533)) ([2b49b61](https://github.com/readmeio/rdme/commit/2b49b61db32aedd0547356697bc567516b78f911))

# [10.10.0-next.4](https://github.com/readmeio/rdme/compare/v10.10.0-next.3...v10.10.0-next.4) (2026-08-31)


### Bug Fixes

* **export:** honor --docs-only when skipping empty pages ([#1523](https://github.com/readmeio/rdme/issues/1523)) ([2c89dec](https://github.com/readmeio/rdme/commit/2c89dec88f60a329ba98189724b4ae1076b5e0e8))

# [10.10.0-next.3](https://github.com/readmeio/rdme/compare/v10.10.0-next.2...v10.10.0-next.3) (2026-08-25)


### Features

* **openapi:** surface target project in upload output ([#1520](https://github.com/readmeio/rdme/issues/1520)) ([53579cc](https://github.com/readmeio/rdme/commit/53579ccd931b66628ac1dc7debad168d50aa221b))

# [10.10.0-next.2](https://github.com/readmeio/rdme/compare/v10.10.0-next.1...v10.10.0-next.2) (2026-08-17)


### Bug Fixes

* Disable javascript execution in 2nd frontmatter ([#1518](https://github.com/readmeio/rdme/issues/1518)) ([922cbde](https://github.com/readmeio/rdme/commit/922cbde6877dc82b610cd787a049d49be851b821))

# [10.10.0-next.1](https://github.com/readmeio/rdme/compare/v10.9.7-next.1...v10.10.0-next.1) (2026-08-12)


### Features

* **openapi:** add configurable upload timeout ([#1516](https://github.com/readmeio/rdme/issues/1516)) ([8c44efe](https://github.com/readmeio/rdme/commit/8c44efe12a399a4088edb289d810e5a20d60028f))

## [10.9.7-next.1](https://github.com/readmeio/rdme/compare/v10.9.6...v10.9.7-next.1) (2026-08-12)


### Bug Fixes

* **openapi:** treat pending uploads as accepted ([#1515](https://github.com/readmeio/rdme/issues/1515)) ([757950c](https://github.com/readmeio/rdme/commit/757950ce49652bd36a95c4cdf04b757b28a907a1))

## [10.9.6](https://github.com/readmeio/rdme/compare/v10.9.5...v10.9.6) (2026-08-06)


### Bug Fixes

* empty commit to force a release ([ff709c7](https://github.com/readmeio/rdme/commit/ff709c73c46e01eb03dda8a5d051c5c945541073))
* empty commit to force a release ([2d2b204](https://github.com/readmeio/rdme/commit/2d2b204e9b19f0fd6b47dfed0b8c309e0bfc8f54))
* empty commit to force a release ([c278eb7](https://github.com/readmeio/rdme/commit/c278eb7ffde95244e42f1fdc4714f891ee3b4079))
* **gha:** bundle undici for OpenAPI URL uploads ([#1514](https://github.com/readmeio/rdme/issues/1514)) ([322ef94](https://github.com/readmeio/rdme/commit/322ef94fa83dfc0c172ea65822589632a82b5e7f)), closes [#1513](https://github.com/readmeio/rdme/issues/1513)

## [10.9.6-next.1](https://github.com/readmeio/rdme/compare/v10.9.5...v10.9.6-next.1) (2026-08-06)


### Bug Fixes

* empty commit to force a release ([2d2b204](https://github.com/readmeio/rdme/commit/2d2b204e9b19f0fd6b47dfed0b8c309e0bfc8f54))
* empty commit to force a release ([c278eb7](https://github.com/readmeio/rdme/commit/c278eb7ffde95244e42f1fdc4714f891ee3b4079))
* **gha:** bundle undici for OpenAPI URL uploads ([#1514](https://github.com/readmeio/rdme/issues/1514)) ([322ef94](https://github.com/readmeio/rdme/commit/322ef94fa83dfc0c172ea65822589632a82b5e7f)), closes [#1513](https://github.com/readmeio/rdme/issues/1513)

## [10.9.5](https://github.com/readmeio/rdme/compare/v10.9.4...v10.9.5) (2026-08-05)


### Bug Fixes

* empty commit to force a release ([d4ea864](https://github.com/readmeio/rdme/commit/d4ea864d58ec5492452ab4727b56e9e7c34a0209))
* **openapi:** improved protections against retrieving invalid URLs ([#1512](https://github.com/readmeio/rdme/issues/1512)) ([cd28601](https://github.com/readmeio/rdme/commit/cd286011695461aa718370cd3b38fd03a308596f))

## [10.9.5-next.1](https://github.com/readmeio/rdme/compare/v10.9.4...v10.9.5-next.1) (2026-08-05)


### Bug Fixes

* **openapi:** improved protections against retrieving invalid URLs ([#1512](https://github.com/readmeio/rdme/issues/1512)) ([cd28601](https://github.com/readmeio/rdme/commit/cd286011695461aa718370cd3b38fd03a308596f))

## [10.9.4](https://github.com/readmeio/rdme/compare/v10.9.3...v10.9.4) (2026-08-03)


### Bug Fixes

* empty commit to force a release ([d25c11d](https://github.com/readmeio/rdme/commit/d25c11d7d483fab56f97000574fd30bad8eee628))
* **openapi:** upgrade our bundler to resolver issues with `$ref` resolutions ([#1499](https://github.com/readmeio/rdme/issues/1499)) ([ae74f2b](https://github.com/readmeio/rdme/commit/ae74f2bd955c26b13253bafd3987a944a586c3a7))

## [10.9.4-next.1](https://github.com/readmeio/rdme/compare/v10.9.3...v10.9.4-next.1) (2026-07-30)


### Bug Fixes

* **openapi:** upgrade our bundler to resolver issues with `$ref` resolutions ([#1499](https://github.com/readmeio/rdme/issues/1499)) ([ae74f2b](https://github.com/readmeio/rdme/commit/ae74f2bd955c26b13253bafd3987a944a586c3a7))

## [10.9.3](https://github.com/readmeio/rdme/compare/v10.9.2...v10.9.3) (2026-07-17)


### Bug Fixes

* **export:** don't crash when a skipped empty page is the parent of exported pages ([#1493](https://github.com/readmeio/rdme/issues/1493)) ([4281ac7](https://github.com/readmeio/rdme/commit/4281ac71846d944fc700c074cd1d9cb4126eea63))

## [10.9.2-next.1](https://github.com/readmeio/rdme/compare/v10.9.1...v10.9.2-next.1) (2026-07-17)

### Bug Fixes

- **export:** don't crash when a skipped empty page is the parent of exported pages ([#1493](https://github.com/readmeio/rdme/issues/1493)) ([4281ac7](https://github.com/readmeio/rdme/commit/4281ac71846d944fc700c074cd1d9cb4126eea63))
- **pages:** preserve `link` frontmatter during dry-run autofix ([#1491](https://github.com/readmeio/rdme/issues/1491)) ([d91b0a3](https://github.com/readmeio/rdme/commit/d91b0a32de5cc780c43564c66e70175e5d1a77dd))

## [10.9.1](https://github.com/readmeio/rdme/compare/v10.9.0...v10.9.1) (2026-06-06)

### Bug Fixes

- **export:** sanitize URIs before using them as directory paths ([#1471](https://github.com/readmeio/rdme/issues/1471)) ([ce2568c](https://github.com/readmeio/rdme/commit/ce2568c366827feaa4efe8ca35777ed1d3dfd51b))
- **gha:** move from node 20 to node 24 ([#1470](https://github.com/readmeio/rdme/issues/1470)) ([893f158](https://github.com/readmeio/rdme/commit/893f158f57b0f461b6f842f764f6ef1e3bfa8c38)), closes [#1469](https://github.com/readmeio/rdme/issues/1469)

## [10.9.1-next.2](https://github.com/readmeio/rdme/compare/v10.9.1-next.1...v10.9.1-next.2) (2026-06-06)

### Bug Fixes

- **export:** sanitize URIs before using them as directory paths ([#1471](https://github.com/readmeio/rdme/issues/1471)) ([ce2568c](https://github.com/readmeio/rdme/commit/ce2568c366827feaa4efe8ca35777ed1d3dfd51b))

## [10.9.1-next.1](https://github.com/readmeio/rdme/compare/v10.9.0...v10.9.1-next.1) (2026-05-22)

### Bug Fixes

- **gha:** move from node 20 to node 24 ([#1470](https://github.com/readmeio/rdme/issues/1470)) ([893f158](https://github.com/readmeio/rdme/commit/893f158f57b0f461b6f842f764f6ef1e3bfa8c38)), closes [#1469](https://github.com/readmeio/rdme/issues/1469)

# [10.9.0](https://github.com/readmeio/rdme/compare/v10.8.0...v10.9.0) (2026-05-18)

### Bug Fixes

- empty commit to trigger a release ([7b960c5](https://github.com/readmeio/rdme/commit/7b960c52364ca35565a2c62621e78cef5e8ddc97))

### Features

- creation of a new `export` command for rdme-compatible files ([#1468](https://github.com/readmeio/rdme/issues/1468)) ([2ab6109](https://github.com/readmeio/rdme/commit/2ab61091a818e05b59648e9e50d5a364f2accdf7))

# [10.9.0-next.1](https://github.com/readmeio/rdme/compare/v10.8.0...v10.9.0-next.1) (2026-05-18)

### Features

- creation of a new `export` command for rdme-compatible files ([#1468](https://github.com/readmeio/rdme/issues/1468)) ([2ab6109](https://github.com/readmeio/rdme/commit/2ab61091a818e05b59648e9e50d5a364f2accdf7))

# [10.8.0](https://github.com/readmeio/rdme/compare/v10.7.0...v10.8.0) (2026-05-13)

### Bug Fixes

- **gha:** argument parsing when using quotations ([#1461](https://github.com/readmeio/rdme/issues/1461)) ([ed4a6ed](https://github.com/readmeio/rdme/commit/ed4a6ed763c5e5260c1c6745bac23eb99610eecd)), closes [#1374](https://github.com/readmeio/rdme/issues/1374)
- improving our error messages when API keys aren't supplied ([#1463](https://github.com/readmeio/rdme/issues/1463)) ([a381af0](https://github.com/readmeio/rdme/commit/a381af015ee726f77a823baf25f32041eede994e))
- mistyped type guard ([25fde5c](https://github.com/readmeio/rdme/commit/25fde5c3cdf967241aa4f868a120a392193d43ed))
- updating our transitive `ip-address` dependency ([#1459](https://github.com/readmeio/rdme/issues/1459)) ([ec04846](https://github.com/readmeio/rdme/commit/ec04846d31193bda994dc0e1f2d885dfc19f370f))

### Features

- improved messaging around inferred OpenAPI slugs when `--slug` is missing ([#1465](https://github.com/readmeio/rdme/issues/1465)) ([ee37d2e](https://github.com/readmeio/rdme/commit/ee37d2e696b60b1c1dc5b5c752826496037ff35d))

# [10.8.0-next.2](https://github.com/readmeio/rdme/compare/v10.8.0-next.1...v10.8.0-next.2) (2026-05-13)

### Bug Fixes

- mistyped type guard ([25fde5c](https://github.com/readmeio/rdme/commit/25fde5c3cdf967241aa4f868a120a392193d43ed))

# [10.8.0-next.1](https://github.com/readmeio/rdme/compare/v10.7.1-next.3...v10.8.0-next.1) (2026-05-13)

### Features

- improved messaging around inferred OpenAPI slugs when `--slug` is missing ([#1465](https://github.com/readmeio/rdme/issues/1465)) ([ee37d2e](https://github.com/readmeio/rdme/commit/ee37d2e696b60b1c1dc5b5c752826496037ff35d))

## [10.7.1-next.3](https://github.com/readmeio/rdme/compare/v10.7.1-next.2...v10.7.1-next.3) (2026-05-11)

### Bug Fixes

- improving our error messages when API keys aren't supplied ([#1463](https://github.com/readmeio/rdme/issues/1463)) ([a381af0](https://github.com/readmeio/rdme/commit/a381af015ee726f77a823baf25f32041eede994e))

## [10.7.1-next.2](https://github.com/readmeio/rdme/compare/v10.7.1-next.1...v10.7.1-next.2) (2026-05-08)

### Bug Fixes

- **gha:** argument parsing when using quotations ([#1461](https://github.com/readmeio/rdme/issues/1461)) ([ed4a6ed](https://github.com/readmeio/rdme/commit/ed4a6ed763c5e5260c1c6745bac23eb99610eecd)), closes [#1374](https://github.com/readmeio/rdme/issues/1374)

## [10.7.1-next.1](https://github.com/readmeio/rdme/compare/v10.7.0...v10.7.1-next.1) (2026-05-07)

### Bug Fixes

- updating our transitive `ip-address` dependency ([#1459](https://github.com/readmeio/rdme/issues/1459)) ([ec04846](https://github.com/readmeio/rdme/commit/ec04846d31193bda994dc0e1f2d885dfc19f370f))

# [10.7.0](https://github.com/readmeio/rdme/compare/v10.6.2...v10.7.0) (2026-05-07)

### Bug Fixes

- `position` sorts should dictate the order that files are uploaded ([#1449](https://github.com/readmeio/rdme/issues/1449)) ([907ac56](https://github.com/readmeio/rdme/commit/907ac569dd03f43faea4d65fa482d4694af05213))
- bumping up our polling queue for OpenAPI uploads from 10 to 25 ([#1456](https://github.com/readmeio/rdme/issues/1456)) ([c531a12](https://github.com/readmeio/rdme/commit/c531a1215fcac8957fe9be6596f117653bb9d3f9))
- **gha:** updating `actions/checkout` to v6 ([f6cf4cc](https://github.com/readmeio/rdme/commit/f6cf4cca71c1ed6e7a9e97612e206ba973957da6))
- **openapi:** upgrading our OpenAPI library resolve `inspect` and `reduce` issues ([#1450](https://github.com/readmeio/rdme/issues/1450)) ([9f8f982](https://github.com/readmeio/rdme/commit/9f8f9828c0f771f97717ea6700aacb9fea6d85c1))

### Features

- **api:** add exponential backoff retry for 5xx errors ([#1401](https://github.com/readmeio/rdme/issues/1401)) ([af4e0ea](https://github.com/readmeio/rdme/commit/af4e0eac632ba109aa96436f16a06bc108403387)), closes [#1325](https://github.com/readmeio/rdme/issues/1325)

# [10.7.0-next.5](https://github.com/readmeio/rdme/compare/v10.7.0-next.4...v10.7.0-next.5) (2026-05-07)

### Bug Fixes

- bumping up our polling queue for OpenAPI uploads from 10 to 25 ([#1456](https://github.com/readmeio/rdme/issues/1456)) ([c531a12](https://github.com/readmeio/rdme/commit/c531a1215fcac8957fe9be6596f117653bb9d3f9))

# [10.7.0-next.4](https://github.com/readmeio/rdme/compare/v10.7.0-next.3...v10.7.0-next.4) (2026-05-01)

### Bug Fixes

- **openapi:** upgrading our OpenAPI library resolve `inspect` and `reduce` issues ([#1450](https://github.com/readmeio/rdme/issues/1450)) ([9f8f982](https://github.com/readmeio/rdme/commit/9f8f9828c0f771f97717ea6700aacb9fea6d85c1))

# [10.7.0-next.3](https://github.com/readmeio/rdme/compare/v10.7.0-next.2...v10.7.0-next.3) (2026-04-30)

### Bug Fixes

- `position` sorts should dictate the order that files are uploaded ([#1449](https://github.com/readmeio/rdme/issues/1449)) ([907ac56](https://github.com/readmeio/rdme/commit/907ac569dd03f43faea4d65fa482d4694af05213))

# [10.7.0-next.2](https://github.com/readmeio/rdme/compare/v10.7.0-next.1...v10.7.0-next.2) (2026-04-29)

### Bug Fixes

- **gha:** updating `actions/checkout` to v6 ([f6cf4cc](https://github.com/readmeio/rdme/commit/f6cf4cca71c1ed6e7a9e97612e206ba973957da6))

# [10.7.0-next.1](https://github.com/readmeio/rdme/compare/v10.6.2...v10.7.0-next.1) (2026-04-28)

### Features

- **api:** add exponential backoff retry for 5xx errors ([#1401](https://github.com/readmeio/rdme/issues/1401)) ([af4e0ea](https://github.com/readmeio/rdme/commit/af4e0eac632ba109aa96436f16a06bc108403387)), closes [#1325](https://github.com/readmeio/rdme/issues/1325)

## [10.6.2](https://github.com/readmeio/rdme/compare/v10.6.1...v10.6.2) (2026-02-24)

### Bug Fixes

- empty commit to trigger release ([9ccc6d8](https://github.com/readmeio/rdme/commit/9ccc6d862fa986508983971d5ab36963f4acdb85))

## [10.6.1](https://github.com/readmeio/rdme/compare/v10.6.0...v10.6.1) (2026-02-24)

### Bug Fixes

- **ci:** update release workflow for new npm publishing process ([74318ac](https://github.com/readmeio/rdme/commit/74318ac30877b8ab3b2248bc2278f44f1b976773))

# [10.6.0](https://github.com/readmeio/rdme/compare/v10.5.3...v10.6.0) (2025-12-05)

### Bug Fixes

- disable javascript execution in frontmatter ([#1396](https://github.com/readmeio/rdme/issues/1396)) ([0032a7a](https://github.com/readmeio/rdme/commit/0032a7a7309d8454ec01b8ac706d69328bc6ee51)), closes [#readPage](https://github.com/readmeio/rdme/issues/readPage)
- **openapi/upload:** more edge case handling for URL uploads ([#1348](https://github.com/readmeio/rdme/issues/1348)) ([76e60b3](https://github.com/readmeio/rdme/commit/76e60b35897aac87aa4720d6c7711228d05c1f82))

### Features

- add dry run flag to upload command ([#1394](https://github.com/readmeio/rdme/issues/1394)) ([558aa50](https://github.com/readmeio/rdme/commit/558aa507214745800bfb5602e59db3abf898adc4))

# [10.6.0-next.1](https://github.com/readmeio/rdme/compare/v10.5.4-next.2...v10.6.0-next.1) (2025-12-05)

### Features

- add dry run flag to upload command ([#1394](https://github.com/readmeio/rdme/issues/1394)) ([558aa50](https://github.com/readmeio/rdme/commit/558aa507214745800bfb5602e59db3abf898adc4))

## [10.5.4-next.2](https://github.com/readmeio/rdme/compare/v10.5.4-next.1...v10.5.4-next.2) (2025-12-05)

### Bug Fixes

- disable javascript execution in frontmatter ([#1396](https://github.com/readmeio/rdme/issues/1396)) ([0032a7a](https://github.com/readmeio/rdme/commit/0032a7a7309d8454ec01b8ac706d69328bc6ee51)), closes [#readPage](https://github.com/readmeio/rdme/issues/readPage)

## [10.5.4-next.1](https://github.com/readmeio/rdme/compare/v10.5.3...v10.5.4-next.1) (2025-10-08)

### Bug Fixes

- **openapi/upload:** more edge case handling for URL uploads ([#1348](https://github.com/readmeio/rdme/issues/1348)) ([76e60b3](https://github.com/readmeio/rdme/commit/76e60b35897aac87aa4720d6c7711228d05c1f82))

## [10.5.3](https://github.com/readmeio/rdme/compare/v10.5.2...v10.5.3) (2025-10-08)

### Bug Fixes

- **openapi/upload:** restore `--working-directory` ([#1369](https://github.com/readmeio/rdme/issues/1369)) ([f8cd895](https://github.com/readmeio/rdme/commit/f8cd895d527dec83044f45d5096cfacaadc7fb86))

## [10.5.3-next.1](https://github.com/readmeio/rdme/compare/v10.5.2...v10.5.3-next.1) (2025-10-08)

### Bug Fixes

- **openapi/upload:** restore `--working-directory` ([#1369](https://github.com/readmeio/rdme/issues/1369)) ([f8cd895](https://github.com/readmeio/rdme/commit/f8cd895d527dec83044f45d5096cfacaadc7fb86))

## [10.5.2](https://github.com/readmeio/rdme/compare/v10.5.1...v10.5.2) (2025-09-24)

### Bug Fixes

- **openapi/upload:** better handling for mismatching files/slugs ([#1345](https://github.com/readmeio/rdme/issues/1345)) ([a16fcae](https://github.com/readmeio/rdme/commit/a16fcaec8f6481ecda8e11f89dce7972a14fd2ed))
- **openapi/upload:** handle funky URLs ([#1344](https://github.com/readmeio/rdme/issues/1344)) ([9a827ab](https://github.com/readmeio/rdme/commit/9a827ab24c828eb80de7afa530b96e6c6cd86526))

## [10.5.2-next.2](https://github.com/readmeio/rdme/compare/v10.5.2-next.1...v10.5.2-next.2) (2025-09-17)

### Bug Fixes

- **openapi/upload:** better handling for mismatching files/slugs ([#1345](https://github.com/readmeio/rdme/issues/1345)) ([a16fcae](https://github.com/readmeio/rdme/commit/a16fcaec8f6481ecda8e11f89dce7972a14fd2ed))

## [10.5.2-next.1](https://github.com/readmeio/rdme/compare/v10.5.1...v10.5.2-next.1) (2025-09-17)

### Bug Fixes

- **openapi/upload:** handle funky URLs ([#1344](https://github.com/readmeio/rdme/issues/1344)) ([9a827ab](https://github.com/readmeio/rdme/commit/9a827ab24c828eb80de7afa530b96e6c6cd86526))

## [10.5.1](https://github.com/readmeio/rdme/compare/v10.5.0...v10.5.1) (2025-09-08)

### Bug Fixes

- **oclif:** disable engine warning ([#1333](https://github.com/readmeio/rdme/issues/1333)) ([f731713](https://github.com/readmeio/rdme/commit/f73171369a9628a7ad7f83550e8955249a8cfdbf))
- **openapi/upload:** unhide `--confirm-overwrite` ([#1332](https://github.com/readmeio/rdme/issues/1332)) ([5f4abb4](https://github.com/readmeio/rdme/commit/5f4abb4b759ea4f3aa3ff09b4bcafab9eea7e837))

## [10.5.1-next.2](https://github.com/readmeio/rdme/compare/v10.5.1-next.1...v10.5.1-next.2) (2025-08-28)

### Bug Fixes

- **openapi/upload:** unhide `--confirm-overwrite` ([#1332](https://github.com/readmeio/rdme/issues/1332)) ([5f4abb4](https://github.com/readmeio/rdme/commit/5f4abb4b759ea4f3aa3ff09b4bcafab9eea7e837))

## [10.5.1-next.1](https://github.com/readmeio/rdme/compare/v10.5.0...v10.5.1-next.1) (2025-08-28)

### Bug Fixes

- **oclif:** disable engine warning ([#1333](https://github.com/readmeio/rdme/issues/1333)) ([f731713](https://github.com/readmeio/rdme/commit/f73171369a9628a7ad7f83550e8955249a8cfdbf))

# [10.5.0](https://github.com/readmeio/rdme/compare/v10.4.0...v10.5.0) (2025-08-22)

### Bug Fixes

- **fetch:** handle non-JSON error responses better ([#1324](https://github.com/readmeio/rdme/issues/1324)) ([383123f](https://github.com/readmeio/rdme/commit/383123f3821f4578321c9f88e306e69513db6ee6))
- **openapi/upload:** custom slugs for URL uploads ([#1313](https://github.com/readmeio/rdme/issues/1313)) ([ab48677](https://github.com/readmeio/rdme/commit/ab486770a95accc0f557351a300067bcf94b248e))
- **v9/docs:** migration guide + deprecation notice updates ([#1208](https://github.com/readmeio/rdme/issues/1208)) ([1fa6adb](https://github.com/readmeio/rdme/commit/1fa6adb78adde4e8a6deb8fcbb2e12f8a0327052))

### Features

- **inspect:** splitting apart `xml` into three fine-tuned datasets ([#1305](https://github.com/readmeio/rdme/issues/1305)) ([2e10328](https://github.com/readmeio/rdme/commit/2e103289b484584c666ff0dc8bd47ffba3cf9e9c))
- new `rage` command for printing out environment data for debugging ([#1310](https://github.com/readmeio/rdme/issues/1310)) ([c773af8](https://github.com/readmeio/rdme/commit/c773af8b0217ab0e201970bc7f478b40b423f753))
- **openapi/upload:** docs + DX enhancements for slugs vs. legacy IDs ([#1309](https://github.com/readmeio/rdme/issues/1309)) ([5272a7e](https://github.com/readmeio/rdme/commit/5272a7e8c03fde24c9912a0dc677d2177415464c))
- **plugins:** add `runRdmeCommand` helper ([#1292](https://github.com/readmeio/rdme/issues/1292)) ([12fea84](https://github.com/readmeio/rdme/commit/12fea840a355b88177878041bd19f57878c2ca96))

# [10.5.0-next.6](https://github.com/readmeio/rdme/compare/v10.5.0-next.5...v10.5.0-next.6) (2025-08-12)

### Features

- **plugins:** add `runRdmeCommand` helper ([#1292](https://github.com/readmeio/rdme/issues/1292)) ([12fea84](https://github.com/readmeio/rdme/commit/12fea840a355b88177878041bd19f57878c2ca96))

# [10.5.0-next.5](https://github.com/readmeio/rdme/compare/v10.5.0-next.4...v10.5.0-next.5) (2025-08-06)

### Bug Fixes

- **fetch:** handle non-JSON error responses better ([#1324](https://github.com/readmeio/rdme/issues/1324)) ([383123f](https://github.com/readmeio/rdme/commit/383123f3821f4578321c9f88e306e69513db6ee6))

# [10.5.0-next.4](https://github.com/readmeio/rdme/compare/v10.5.0-next.3...v10.5.0-next.4) (2025-07-29)

### Features

- **openapi/upload:** docs + DX enhancements for slugs vs. legacy IDs ([#1309](https://github.com/readmeio/rdme/issues/1309)) ([5272a7e](https://github.com/readmeio/rdme/commit/5272a7e8c03fde24c9912a0dc677d2177415464c))

# [10.5.0-next.3](https://github.com/readmeio/rdme/compare/v10.5.0-next.2...v10.5.0-next.3) (2025-07-29)

### Features

- new `rage` command for printing out environment data for debugging ([#1310](https://github.com/readmeio/rdme/issues/1310)) ([c773af8](https://github.com/readmeio/rdme/commit/c773af8b0217ab0e201970bc7f478b40b423f753))

# [10.5.0-next.2](https://github.com/readmeio/rdme/compare/v10.5.0-next.1...v10.5.0-next.2) (2025-07-28)

### Bug Fixes

- **openapi/upload:** custom slugs for URL uploads ([#1313](https://github.com/readmeio/rdme/issues/1313)) ([ab48677](https://github.com/readmeio/rdme/commit/ab486770a95accc0f557351a300067bcf94b248e))

# [10.5.0-next.1](https://github.com/readmeio/rdme/compare/v10.4.1-next.1...v10.5.0-next.1) (2025-07-16)

### Features

- **inspect:** splitting apart `xml` into three fine-tuned datasets ([#1305](https://github.com/readmeio/rdme/issues/1305)) ([2e10328](https://github.com/readmeio/rdme/commit/2e103289b484584c666ff0dc8bd47ffba3cf9e9c))

## [10.4.1-next.1](https://github.com/readmeio/rdme/compare/v10.4.0...v10.4.1-next.1) (2025-07-08)

### Bug Fixes

- **v9/docs:** migration guide + deprecation notice updates ([#1208](https://github.com/readmeio/rdme/issues/1208)) ([1fa6adb](https://github.com/readmeio/rdme/commit/1fa6adb78adde4e8a6deb8fcbb2e12f8a0327052))

## [9.2.2](https://github.com/readmeio/rdme/compare/v9.2.1...v9.2.2) (2025-07-08)

### Bug Fixes

- **v9/docs:** migration guide + deprecation notice updates ([#1208](https://github.com/readmeio/rdme/issues/1208)) ([1fa6adb](https://github.com/readmeio/rdme/commit/1fa6adb78adde4e8a6deb8fcbb2e12f8a0327052))

# [10.4.0](https://github.com/readmeio/rdme/compare/v10.3.0...v10.4.0) (2025-07-08)

### Bug Fixes

- **pages/upload:** decouple autofixing and uploads ([#1282](https://github.com/readmeio/rdme/issues/1282)) ([d5a6fe9](https://github.com/readmeio/rdme/commit/d5a6fe9a7e0dc541a3ff4196d4f17413505a0ada))
- **v9/openapi:** problem with `FormData` compositions on Node 24 ([#1242](https://github.com/readmeio/rdme/issues/1242)) ([046842f](https://github.com/readmeio/rdme/commit/046842f7898ccdf6ce6cd910b8622b6ab9a380c6))

### Features

- add legacy id flag to openapi upload ([#1278](https://github.com/readmeio/rdme/issues/1278)) ([7871f31](https://github.com/readmeio/rdme/commit/7871f310c86e8b5e17399cff4215a6f69cc9d06d))
- **logger:** improved warnings for GHA users ([#1290](https://github.com/readmeio/rdme/issues/1290)) ([ec138c5](https://github.com/readmeio/rdme/commit/ec138c57037b7d3498ef3245e63842a4b37b415b))
- mark page upload commands as stable, update migration guide ([#1287](https://github.com/readmeio/rdme/issues/1287)) ([0a03bd6](https://github.com/readmeio/rdme/commit/0a03bd6974b55807c400d9b98ec619f385f4aa0e))
- new `custompages upload` command ([#1265](https://github.com/readmeio/rdme/issues/1265)) ([dc4ceb4](https://github.com/readmeio/rdme/commit/dc4ceb48f8baafbfed57d97a6900b392f608023b))
- **openapi:** add `openapi resolve` ([#1063](https://github.com/readmeio/rdme/issues/1063)) ([987e103](https://github.com/readmeio/rdme/commit/987e1039813744738d73c0396d045e1d2a5349bf))
- **openapi:** adding a warning for our experimental postman support ([#1277](https://github.com/readmeio/rdme/issues/1277)) ([ac0b068](https://github.com/readmeio/rdme/commit/ac0b068bcbe738c2fdbd306b66ec7ec1514f5766))
- support for `rdme changelog upload` ([#1272](https://github.com/readmeio/rdme/issues/1272)) ([fd594f3](https://github.com/readmeio/rdme/commit/fd594f31c3025d1c086975eb5d09eae6b04f885e))

# [10.4.0-next.9](https://github.com/readmeio/rdme/compare/v10.4.0-next.8...v10.4.0-next.9) (2025-07-08)

### Features

- mark page upload commands as stable, update migration guide ([#1287](https://github.com/readmeio/rdme/issues/1287)) ([0a03bd6](https://github.com/readmeio/rdme/commit/0a03bd6974b55807c400d9b98ec619f385f4aa0e))

# [10.4.0-next.8](https://github.com/readmeio/rdme/compare/v10.4.0-next.7...v10.4.0-next.8) (2025-07-08)

### Features

- **logger:** improved warnings for GHA users ([#1290](https://github.com/readmeio/rdme/issues/1290)) ([ec138c5](https://github.com/readmeio/rdme/commit/ec138c57037b7d3498ef3245e63842a4b37b415b))

# [10.4.0-next.7](https://github.com/readmeio/rdme/compare/v10.4.0-next.6...v10.4.0-next.7) (2025-07-02)

### Bug Fixes

- **v9/openapi:** problem with `FormData` compositions on Node 24 ([#1242](https://github.com/readmeio/rdme/issues/1242)) ([046842f](https://github.com/readmeio/rdme/commit/046842f7898ccdf6ce6cd910b8622b6ab9a380c6))

# [10.4.0-next.6](https://github.com/readmeio/rdme/compare/v10.4.0-next.5...v10.4.0-next.6) (2025-07-02)

### Bug Fixes

- **pages/upload:** decouple autofixing and uploads ([#1282](https://github.com/readmeio/rdme/issues/1282)) ([d5a6fe9](https://github.com/readmeio/rdme/commit/d5a6fe9a7e0dc541a3ff4196d4f17413505a0ada))

# [10.4.0-next.5](https://github.com/readmeio/rdme/compare/v10.4.0-next.4...v10.4.0-next.5) (2025-07-01)

### Features

- **openapi:** add `openapi resolve` ([#1063](https://github.com/readmeio/rdme/issues/1063)) ([987e103](https://github.com/readmeio/rdme/commit/987e1039813744738d73c0396d045e1d2a5349bf))

# [10.4.0-next.4](https://github.com/readmeio/rdme/compare/v10.4.0-next.3...v10.4.0-next.4) (2025-06-27)

### Features

- add legacy id flag to openapi upload ([#1278](https://github.com/readmeio/rdme/issues/1278)) ([7871f31](https://github.com/readmeio/rdme/commit/7871f310c86e8b5e17399cff4215a6f69cc9d06d))

# [10.4.0-next.3](https://github.com/readmeio/rdme/compare/v10.4.0-next.2...v10.4.0-next.3) (2025-06-26)

### Features

- support for `rdme changelog upload` ([#1272](https://github.com/readmeio/rdme/issues/1272)) ([fd594f3](https://github.com/readmeio/rdme/commit/fd594f31c3025d1c086975eb5d09eae6b04f885e))

# [10.4.0-next.2](https://github.com/readmeio/rdme/compare/v10.4.0-next.1...v10.4.0-next.2) (2025-06-26)

### Features

- **openapi:** adding a warning for our experimental postman support ([#1277](https://github.com/readmeio/rdme/issues/1277)) ([ac0b068](https://github.com/readmeio/rdme/commit/ac0b068bcbe738c2fdbd306b66ec7ec1514f5766))

# [10.4.0-next.1](https://github.com/readmeio/rdme/compare/v10.3.0...v10.4.0-next.1) (2025-06-25)

### Features

- new `custompages upload` command ([#1265](https://github.com/readmeio/rdme/issues/1265)) ([dc4ceb4](https://github.com/readmeio/rdme/commit/dc4ceb48f8baafbfed57d97a6900b392f608023b))

# [10.3.0](https://github.com/readmeio/rdme/compare/v10.2.2...v10.3.0) (2025-06-24)

### Bug Fixes

- **lib/fetchSchema:** don't fetch OAS schemas from our API ([#1267](https://github.com/readmeio/rdme/issues/1267)) ([7344309](https://github.com/readmeio/rdme/commit/734430959645181e2a85d56a237e58c88fc79347))
- **openapi/upload:** handle `pending_update` ([#1269](https://github.com/readmeio/rdme/issues/1269)) ([9e94ac1](https://github.com/readmeio/rdme/commit/9e94ac1e1318b05b8bb133829805d431fc3f2558))

### Features

- filter `oas/analyzer` data by allowed keys ([#1259](https://github.com/readmeio/rdme/issues/1259)) ([766fb42](https://github.com/readmeio/rdme/commit/766fb42e246d098f87080abc2cd5af668b37ef03))
- new `reference upload` command ([#1261](https://github.com/readmeio/rdme/issues/1261)) ([01e8198](https://github.com/readmeio/rdme/commit/01e81989823fb846e1719ab25470bb67c1d9a021))
- properly display file size feature in openapi inspect command ([#1257](https://github.com/readmeio/rdme/issues/1257)) ([d957cb2](https://github.com/readmeio/rdme/commit/d957cb2cac078b88bd9ec2737d5358faa05e3449))

# [10.3.0-next.5](https://github.com/readmeio/rdme/compare/v10.3.0-next.4...v10.3.0-next.5) (2025-06-23)

### Bug Fixes

- **openapi/upload:** handle `pending_update` ([#1269](https://github.com/readmeio/rdme/issues/1269)) ([9e94ac1](https://github.com/readmeio/rdme/commit/9e94ac1e1318b05b8bb133829805d431fc3f2558))

# [10.3.0-next.4](https://github.com/readmeio/rdme/compare/v10.3.0-next.3...v10.3.0-next.4) (2025-06-23)

### Bug Fixes

- **lib/fetchSchema:** don't fetch OAS schemas from our API ([#1267](https://github.com/readmeio/rdme/issues/1267)) ([7344309](https://github.com/readmeio/rdme/commit/734430959645181e2a85d56a237e58c88fc79347))

# [10.3.0-next.3](https://github.com/readmeio/rdme/compare/v10.3.0-next.2...v10.3.0-next.3) (2025-06-18)

### Features

- new `reference upload` command ([#1261](https://github.com/readmeio/rdme/issues/1261)) ([01e8198](https://github.com/readmeio/rdme/commit/01e81989823fb846e1719ab25470bb67c1d9a021))

# [10.3.0-next.2](https://github.com/readmeio/rdme/compare/v10.3.0-next.1...v10.3.0-next.2) (2025-06-06)

### Features

- filter `oas/analyzer` data by allowed keys ([#1259](https://github.com/readmeio/rdme/issues/1259)) ([766fb42](https://github.com/readmeio/rdme/commit/766fb42e246d098f87080abc2cd5af668b37ef03))

# [10.3.0-next.1](https://github.com/readmeio/rdme/compare/v10.2.2...v10.3.0-next.1) (2025-06-05)

### Features

- properly display file size feature in openapi inspect command ([#1257](https://github.com/readmeio/rdme/issues/1257)) ([d957cb2](https://github.com/readmeio/rdme/commit/d957cb2cac078b88bd9ec2737d5358faa05e3449))

## [9.2.1](https://github.com/readmeio/rdme/compare/v9.2.0...v9.2.1) (2025-05-13)

### Bug Fixes

- **v9/openapi:** problem with `FormData` compositions on Node 24 ([#1242](https://github.com/readmeio/rdme/issues/1242)) ([046842f](https://github.com/readmeio/rdme/commit/046842f7898ccdf6ce6cd910b8622b6ab9a380c6))

## [10.2.2](https://github.com/readmeio/rdme/compare/v10.2.1...v10.2.2) (2025-05-12)

### Bug Fixes

- **openapi/upload:** problem with `FormData` compositions on Node 24 ([#1241](https://github.com/readmeio/rdme/issues/1241)) ([e358192](https://github.com/readmeio/rdme/commit/e358192a5d611905be8c457ed402e9fe6dcbf766))

## [10.2.2-next.1](https://github.com/readmeio/rdme/compare/v10.2.1...v10.2.2-next.1) (2025-05-12)

### Bug Fixes

- **openapi/upload:** problem with `FormData` compositions on Node 24 ([#1241](https://github.com/readmeio/rdme/issues/1241)) ([e358192](https://github.com/readmeio/rdme/commit/e358192a5d611905be8c457ed402e9fe6dcbf766))

## [10.2.1](https://github.com/readmeio/rdme/compare/v10.2.0...v10.2.1) (2025-05-05)

### Bug Fixes

- remove `/version` API deprecation warnings ([#1238](https://github.com/readmeio/rdme/issues/1238)) ([c0846d5](https://github.com/readmeio/rdme/commit/c0846d576bef4ceca9d550c72bedb860b5e09d91))

## [10.2.1-next.1](https://github.com/readmeio/rdme/compare/v10.2.0...v10.2.1-next.1) (2025-04-30)

### Bug Fixes

- remove `/version` API deprecation warnings ([#1238](https://github.com/readmeio/rdme/issues/1238)) ([c0846d5](https://github.com/readmeio/rdme/commit/c0846d576bef4ceca9d550c72bedb860b5e09d91))

# [10.2.0](https://github.com/readmeio/rdme/compare/v10.1.1...v10.2.0) (2025-04-29)

### Bug Fixes

- **docs/upload:** add safeguard if projects have bidi enabled ([#1175](https://github.com/readmeio/rdme/issues/1175)) ([e66b257](https://github.com/readmeio/rdme/commit/e66b257600d0b774da67a4e10eda7c9b9fc8937d))
- **docs/upload:** switch from `HEAD` to `GET` for initial page fetch ([#1224](https://github.com/readmeio/rdme/issues/1224)) ([0e657c6](https://github.com/readmeio/rdme/commit/0e657c67058690d50af7de78d957ca4cbd744d45))
- **docs/upload:** upload progress via ora ([#1231](https://github.com/readmeio/rdme/issues/1231)) ([0549f66](https://github.com/readmeio/rdme/commit/0549f66986efc0295568b928eb54a8f56ebd64cb))
- fetch util types ([#1218](https://github.com/readmeio/rdme/issues/1218)) ([453efe9](https://github.com/readmeio/rdme/commit/453efe94d5f6fc51a886de0d06e7de8a15523bd7))
- more copy edits, snapshot changes, fixes to get tests passing ([5755efa](https://github.com/readmeio/rdme/commit/5755efa1692b83ced734c7add34910b3c14de31c))
- **openapi/upload:** add warning for unexpected slugs ([55e0974](https://github.com/readmeio/rdme/commit/55e09749466b72e68e188aa964c9317000012c39))
- **openapi/upload:** improved handling for YAML files ([#1154](https://github.com/readmeio/rdme/issues/1154)) ([f1e4d16](https://github.com/readmeio/rdme/commit/f1e4d16a40915c5fa4e8d006420cd9d150d082d3))
- timeouts on `doc:upload` ([#1227](https://github.com/readmeio/rdme/issues/1227)) ([a7961ce](https://github.com/readmeio/rdme/commit/a7961cea75517548bfaadd2cfb6df2197d9c0106))
- **v9:** point to correct dist-tag for outdated version notifications ([#1156](https://github.com/readmeio/rdme/issues/1156)) ([099060d](https://github.com/readmeio/rdme/commit/099060d2c9eefb5335277edc5201ca74001f447f))

### Features

- `rdme docs upload` ([#1159](https://github.com/readmeio/rdme/issues/1159)) ([69f9c7e](https://github.com/readmeio/rdme/commit/69f9c7e0ae213a91dfb7b0d360cb4d8097156ff5))
- add `docs migrate` command ([#1220](https://github.com/readmeio/rdme/issues/1220)) ([67bd2ef](https://github.com/readmeio/rdme/commit/67bd2ef684ef1bb6e3ba2a533678a5a5ec85ef01))
- better guides types, expose page stat type for `renderable` status ([#1236](https://github.com/readmeio/rdme/issues/1236)) ([408253a](https://github.com/readmeio/rdme/commit/408253ad35b2c65409465a230c8a16d90f7540e6))
- **cli:** add support for plugins ([#1213](https://github.com/readmeio/rdme/issues/1213)) ([004c8bc](https://github.com/readmeio/rdme/commit/004c8bc68c8b8af868178b4bf6382fb55023fed8))
- **docs/migrate:** add ability to unzip archives ([#1226](https://github.com/readmeio/rdme/issues/1226)) ([334e125](https://github.com/readmeio/rdme/commit/334e125065f075fc42063d4bf3817adaa7a3f09a))
- **docs/migrate:** migration stats ([#1230](https://github.com/readmeio/rdme/issues/1230)) ([ba3f062](https://github.com/readmeio/rdme/commit/ba3f062bb268ca0ed272720e74738d08e9d4fded))
- **docs/upload:** support `.mdx` file extension ([#1198](https://github.com/readmeio/rdme/issues/1198)) ([89f43fe](https://github.com/readmeio/rdme/commit/89f43fe5c3eb99f1a1ffb851b2ee1b70409006d2))
- **docs:** add `--hide-experimental-warning` flag ([#1229](https://github.com/readmeio/rdme/issues/1229)) ([250e9ce](https://github.com/readmeio/rdme/commit/250e9ce8900d04b1498f28a2b77c3b5c6eb0ab39))
- **docs:** add ability to bypass autofix prompt ([#1234](https://github.com/readmeio/rdme/issues/1234)) ([0407330](https://github.com/readmeio/rdme/commit/04073306708be5f641f128843e95f2eed0a8f00d))
- expose `readdirRecursive` ([fdf21fa](https://github.com/readmeio/rdme/commit/fdf21faadbecd276d3b4a1f5ed7bdafd0abf288c))
- expose fetch utils ([#1217](https://github.com/readmeio/rdme/issues/1217)) ([0049a06](https://github.com/readmeio/rdme/commit/0049a06822050b45cf6621b8463df7daff2dceb4))
- exposing types for creating API keys to plugins ([#1225](https://github.com/readmeio/rdme/issues/1225)) ([b625d80](https://github.com/readmeio/rdme/commit/b625d80db78ec5696dd0bb055c504f83fcf9c66d))
- minor tweaks to plugin extensibility ([#1221](https://github.com/readmeio/rdme/issues/1221)) ([4c72743](https://github.com/readmeio/rdme/commit/4c72743570aebf55e635036ac65e504e5c988c80))
- **openapi/upload:** add `--confirm-overwrite` flag ([#1168](https://github.com/readmeio/rdme/issues/1168)) ([59a913f](https://github.com/readmeio/rdme/commit/59a913f9196bd01fe3e17d0dca8965bf609425c1))
- **openapi:** improvements to circular ref detection, validation errors ([#1189](https://github.com/readmeio/rdme/issues/1189)) ([683320f](https://github.com/readmeio/rdme/commit/683320f976c04f196e7ab36cad8acb554ccc38fc))
- **openapi:** improvements to circular ref detection, validation errors ([#1189](https://github.com/readmeio/rdme/issues/1189)) ([57b732f](https://github.com/readmeio/rdme/commit/57b732f870680afe2ff7fcda4221468e4763bd7a))
- various changes to get us plugin-ready ([#1216](https://github.com/readmeio/rdme/issues/1216)) ([7cbe12b](https://github.com/readmeio/rdme/commit/7cbe12b1dbf1d3fc3776345577c0bf7c16ebf5b7))

### Reverts

- don't use v9 release channel in v10 ([db80253](https://github.com/readmeio/rdme/commit/db80253bdd0af66057e6ef7bcb367be6de7e0ce5))

# [10.2.0-next.24](https://github.com/readmeio/rdme/compare/v10.2.0-next.23...v10.2.0-next.24) (2025-04-28)

### Features

- better guides types, expose page stat type for `renderable` status ([#1236](https://github.com/readmeio/rdme/issues/1236)) ([408253a](https://github.com/readmeio/rdme/commit/408253ad35b2c65409465a230c8a16d90f7540e6))

# [10.2.0-next.23](https://github.com/readmeio/rdme/compare/v10.2.0-next.22...v10.2.0-next.23) (2025-04-25)

### Features

- **docs:** add ability to bypass autofix prompt ([#1234](https://github.com/readmeio/rdme/issues/1234)) ([0407330](https://github.com/readmeio/rdme/commit/04073306708be5f641f128843e95f2eed0a8f00d))

# [10.2.0-next.22](https://github.com/readmeio/rdme/compare/v10.2.0-next.21...v10.2.0-next.22) (2025-04-24)

### Bug Fixes

- **docs/upload:** upload progress via ora ([#1231](https://github.com/readmeio/rdme/issues/1231)) ([0549f66](https://github.com/readmeio/rdme/commit/0549f66986efc0295568b928eb54a8f56ebd64cb))

# [10.2.0-next.21](https://github.com/readmeio/rdme/compare/v10.2.0-next.20...v10.2.0-next.21) (2025-04-24)

### Features

- expose `readdirRecursive` ([fdf21fa](https://github.com/readmeio/rdme/commit/fdf21faadbecd276d3b4a1f5ed7bdafd0abf288c))

# [10.2.0-next.20](https://github.com/readmeio/rdme/compare/v10.2.0-next.19...v10.2.0-next.20) (2025-04-24)

### Features

- **docs/migrate:** migration stats ([#1230](https://github.com/readmeio/rdme/issues/1230)) ([ba3f062](https://github.com/readmeio/rdme/commit/ba3f062bb268ca0ed272720e74738d08e9d4fded))

# [10.2.0-next.19](https://github.com/readmeio/rdme/compare/v10.2.0-next.18...v10.2.0-next.19) (2025-04-23)

### Features

- **docs:** add `--hide-experimental-warning` flag ([#1229](https://github.com/readmeio/rdme/issues/1229)) ([250e9ce](https://github.com/readmeio/rdme/commit/250e9ce8900d04b1498f28a2b77c3b5c6eb0ab39))

# [10.2.0-next.18](https://github.com/readmeio/rdme/compare/v10.2.0-next.17...v10.2.0-next.18) (2025-04-22)

### Bug Fixes

- timeouts on `doc:upload` ([#1227](https://github.com/readmeio/rdme/issues/1227)) ([a7961ce](https://github.com/readmeio/rdme/commit/a7961cea75517548bfaadd2cfb6df2197d9c0106))

# [10.2.0-next.17](https://github.com/readmeio/rdme/compare/v10.2.0-next.16...v10.2.0-next.17) (2025-04-22)

### Features

- **docs/migrate:** add ability to unzip archives ([#1226](https://github.com/readmeio/rdme/issues/1226)) ([334e125](https://github.com/readmeio/rdme/commit/334e125065f075fc42063d4bf3817adaa7a3f09a))

# [10.2.0-next.16](https://github.com/readmeio/rdme/compare/v10.2.0-next.15...v10.2.0-next.16) (2025-04-22)

### Features

- exposing types for creating API keys to plugins ([#1225](https://github.com/readmeio/rdme/issues/1225)) ([b625d80](https://github.com/readmeio/rdme/commit/b625d80db78ec5696dd0bb055c504f83fcf9c66d))

# [10.2.0-next.15](https://github.com/readmeio/rdme/compare/v10.2.0-next.14...v10.2.0-next.15) (2025-04-22)

### Bug Fixes

- **docs/upload:** switch from `HEAD` to `GET` for initial page fetch ([#1224](https://github.com/readmeio/rdme/issues/1224)) ([0e657c6](https://github.com/readmeio/rdme/commit/0e657c67058690d50af7de78d957ca4cbd744d45))

# [10.2.0-next.14](https://github.com/readmeio/rdme/compare/v10.2.0-next.13...v10.2.0-next.14) (2025-04-21)

### Features

- minor tweaks to plugin extensibility ([#1221](https://github.com/readmeio/rdme/issues/1221)) ([4c72743](https://github.com/readmeio/rdme/commit/4c72743570aebf55e635036ac65e504e5c988c80))

# [10.2.0-next.13](https://github.com/readmeio/rdme/compare/v10.2.0-next.12...v10.2.0-next.13) (2025-04-21)

### Features

- add `docs migrate` command ([#1220](https://github.com/readmeio/rdme/issues/1220)) ([67bd2ef](https://github.com/readmeio/rdme/commit/67bd2ef684ef1bb6e3ba2a533678a5a5ec85ef01))

# [10.2.0-next.12](https://github.com/readmeio/rdme/compare/v10.2.0-next.11...v10.2.0-next.12) (2025-04-21)

### Bug Fixes

- fetch util types ([#1218](https://github.com/readmeio/rdme/issues/1218)) ([453efe9](https://github.com/readmeio/rdme/commit/453efe94d5f6fc51a886de0d06e7de8a15523bd7))

# [10.2.0-next.11](https://github.com/readmeio/rdme/compare/v10.2.0-next.10...v10.2.0-next.11) (2025-04-19)

### Features

- expose fetch utils ([#1217](https://github.com/readmeio/rdme/issues/1217)) ([0049a06](https://github.com/readmeio/rdme/commit/0049a06822050b45cf6621b8463df7daff2dceb4))

# [10.2.0-next.10](https://github.com/readmeio/rdme/compare/v10.2.0-next.9...v10.2.0-next.10) (2025-04-18)

### Features

- various changes to get us plugin-ready ([#1216](https://github.com/readmeio/rdme/issues/1216)) ([7cbe12b](https://github.com/readmeio/rdme/commit/7cbe12b1dbf1d3fc3776345577c0bf7c16ebf5b7))

# [10.2.0-next.9](https://github.com/readmeio/rdme/compare/v10.2.0-next.8...v10.2.0-next.9) (2025-04-17)

### Features

- **cli:** add support for plugins ([#1213](https://github.com/readmeio/rdme/issues/1213)) ([004c8bc](https://github.com/readmeio/rdme/commit/004c8bc68c8b8af868178b4bf6382fb55023fed8))

# [10.2.0-next.8](https://github.com/readmeio/rdme/compare/v10.2.0-next.7...v10.2.0-next.8) (2025-03-31)

### Bug Fixes

- **docs/upload:** add safeguard if projects have bidi enabled ([#1175](https://github.com/readmeio/rdme/issues/1175)) ([e66b257](https://github.com/readmeio/rdme/commit/e66b257600d0b774da67a4e10eda7c9b9fc8937d))

# [10.2.0-next.7](https://github.com/readmeio/rdme/compare/v10.2.0-next.6...v10.2.0-next.7) (2025-03-20)

### Features

- **docs/upload:** support `.mdx` file extension ([#1198](https://github.com/readmeio/rdme/issues/1198)) ([89f43fe](https://github.com/readmeio/rdme/commit/89f43fe5c3eb99f1a1ffb851b2ee1b70409006d2))

# [10.2.0-next.6](https://github.com/readmeio/rdme/compare/v10.2.0-next.5...v10.2.0-next.6) (2025-03-19)

### Bug Fixes

- more copy edits, snapshot changes, fixes to get tests passing ([5755efa](https://github.com/readmeio/rdme/commit/5755efa1692b83ced734c7add34910b3c14de31c))

### Features

- **openapi:** improvements to circular ref detection, validation errors ([#1189](https://github.com/readmeio/rdme/issues/1189)) ([683320f](https://github.com/readmeio/rdme/commit/683320f976c04f196e7ab36cad8acb554ccc38fc))

# [9.2.0](https://github.com/readmeio/rdme/compare/v9.1.1...v9.2.0) (2025-03-19)

### Bug Fixes

- more copy edits, snapshot changes, fixes to get tests passing ([5755efa](https://github.com/readmeio/rdme/commit/5755efa1692b83ced734c7add34910b3c14de31c))

### Features

- **openapi:** improvements to circular ref detection, validation errors ([#1189](https://github.com/readmeio/rdme/issues/1189)) ([683320f](https://github.com/readmeio/rdme/commit/683320f976c04f196e7ab36cad8acb554ccc38fc))

# [10.2.0-next.5](https://github.com/readmeio/rdme/compare/v10.2.0-next.4...v10.2.0-next.5) (2025-03-05)

### Features

- **openapi:** improvements to circular ref detection, validation errors ([#1189](https://github.com/readmeio/rdme/issues/1189)) ([57b732f](https://github.com/readmeio/rdme/commit/57b732f870680afe2ff7fcda4221468e4763bd7a))

# [10.2.0-next.4](https://github.com/readmeio/rdme/compare/v10.2.0-next.3...v10.2.0-next.4) (2025-02-24)

### Features

- **openapi/upload:** add `--confirm-overwrite` flag ([#1168](https://github.com/readmeio/rdme/issues/1168)) ([59a913f](https://github.com/readmeio/rdme/commit/59a913f9196bd01fe3e17d0dca8965bf609425c1))

# [10.2.0-next.3](https://github.com/readmeio/rdme/compare/v10.2.0-next.2...v10.2.0-next.3) (2025-02-19)

### Bug Fixes

- **openapi/upload:** improved handling for YAML files ([#1154](https://github.com/readmeio/rdme/issues/1154)) ([f1e4d16](https://github.com/readmeio/rdme/commit/f1e4d16a40915c5fa4e8d006420cd9d150d082d3))

# [10.2.0-next.2](https://github.com/readmeio/rdme/compare/v10.2.0-next.1...v10.2.0-next.2) (2025-02-19)

### Bug Fixes

- **openapi/upload:** add warning for unexpected slugs ([55e0974](https://github.com/readmeio/rdme/commit/55e09749466b72e68e188aa964c9317000012c39))

# [10.2.0-next.1](https://github.com/readmeio/rdme/compare/v10.1.2-next.1...v10.2.0-next.1) (2025-02-04)

### Features

- `rdme docs upload` ([#1159](https://github.com/readmeio/rdme/issues/1159)) ([69f9c7e](https://github.com/readmeio/rdme/commit/69f9c7e0ae213a91dfb7b0d360cb4d8097156ff5))

## [10.1.2-next.1](https://github.com/readmeio/rdme/compare/v10.1.1...v10.1.2-next.1) (2025-02-03)

### Bug Fixes

- **v9:** point to correct dist-tag for outdated version notifications ([#1156](https://github.com/readmeio/rdme/issues/1156)) ([099060d](https://github.com/readmeio/rdme/commit/099060d2c9eefb5335277edc5201ca74001f447f))

### Reverts

- don't use v9 release channel in v10 ([db80253](https://github.com/readmeio/rdme/commit/db80253bdd0af66057e6ef7bcb367be6de7e0ce5))

## [9.1.1](https://github.com/readmeio/rdme/compare/v9.1.0...v9.1.1) (2025-02-03)

### Bug Fixes

- **v9:** point to correct dist-tag for outdated version notifications ([#1156](https://github.com/readmeio/rdme/issues/1156)) ([099060d](https://github.com/readmeio/rdme/commit/099060d2c9eefb5335277edc5201ca74001f447f))

## [10.1.1](https://github.com/readmeio/rdme/compare/v10.1.0...v10.1.1) (2025-01-28)

### Bug Fixes

- **openapi:** adding support for OpenAPI 3.1.1, 3.0.4 and basic auth fetches ([#1153](https://github.com/readmeio/rdme/issues/1153)) ([6fad02b](https://github.com/readmeio/rdme/commit/6fad02bd257337cd69deb8d12a8cb3bfd9cffc11)), closes [#1152](https://github.com/readmeio/rdme/issues/1152)

## [10.1.1-next.1](https://github.com/readmeio/rdme/compare/v10.1.0...v10.1.1-next.1) (2025-01-25)

### Bug Fixes

- **openapi:** adding support for OpenAPI 3.1.1, 3.0.4 and basic auth fetches ([#1153](https://github.com/readmeio/rdme/issues/1153)) ([6fad02b](https://github.com/readmeio/rdme/commit/6fad02bd257337cd69deb8d12a8cb3bfd9cffc11)), closes [#1152](https://github.com/readmeio/rdme/issues/1152)

# [10.1.0](https://github.com/readmeio/rdme/compare/v10.0.0...v10.1.0) (2025-01-14)

### Bug Fixes

- **openapi:** type fixes in `prepareOas` ([#1141](https://github.com/readmeio/rdme/issues/1141)) ([fc55d28](https://github.com/readmeio/rdme/commit/fc55d285658e7918bc697398d7c2b10e8a39cacc))

### Features

- **openapi:** a fresh coat of paint on `openapi inspect` ([#1127](https://github.com/readmeio/rdme/issues/1127)) ([ff8c304](https://github.com/readmeio/rdme/commit/ff8c304c84cb58aa27754d9f5a85092e610ed1f4))
- **openapi:** tooling upgrades ([#1126](https://github.com/readmeio/rdme/issues/1126)) ([6678d68](https://github.com/readmeio/rdme/commit/6678d689d6a41347e249b15a8f78b1ba1bde8154))
- **v9:** backport openapi tooling etc. from v10 ([#1145](https://github.com/readmeio/rdme/issues/1145)) ([14828db](https://github.com/readmeio/rdme/commit/14828db4aa8d29c2509198ed2be53b91e9ce3fdb))

# [10.1.0-next.4](https://github.com/readmeio/rdme/compare/v10.1.0-next.3...v10.1.0-next.4) (2025-01-06)

### Features

- **v9:** backport openapi tooling etc. from v10 ([#1145](https://github.com/readmeio/rdme/issues/1145)) ([14828db](https://github.com/readmeio/rdme/commit/14828db4aa8d29c2509198ed2be53b91e9ce3fdb))

# [10.1.0-next.3](https://github.com/readmeio/rdme/compare/v10.1.0-next.2...v10.1.0-next.3) (2025-01-06)

### Bug Fixes

- **openapi:** type fixes in `prepareOas` ([#1141](https://github.com/readmeio/rdme/issues/1141)) ([fc55d28](https://github.com/readmeio/rdme/commit/fc55d285658e7918bc697398d7c2b10e8a39cacc))

# [9.1.0](https://github.com/readmeio/rdme/compare/v9.0.5...v9.1.0) (2025-01-06)

### Features

- **v9:** backport openapi tooling etc. from v10 ([#1145](https://github.com/readmeio/rdme/issues/1145)) ([14828db](https://github.com/readmeio/rdme/commit/14828db4aa8d29c2509198ed2be53b91e9ce3fdb))

# [10.1.0-next.2](https://github.com/readmeio/rdme/compare/v10.1.0-next.1...v10.1.0-next.2) (2025-01-06)

### Features

- **openapi:** a fresh coat of paint on `openapi inspect` ([#1127](https://github.com/readmeio/rdme/issues/1127)) ([ff8c304](https://github.com/readmeio/rdme/commit/ff8c304c84cb58aa27754d9f5a85092e610ed1f4))

# [10.1.0-next.1](https://github.com/readmeio/rdme/compare/v10.0.0...v10.1.0-next.1) (2025-01-06)

### Features

- **openapi:** tooling upgrades ([#1126](https://github.com/readmeio/rdme/issues/1126)) ([6678d68](https://github.com/readmeio/rdme/commit/6678d689d6a41347e249b15a8f78b1ba1bde8154))

# [10.0.0](https://github.com/readmeio/rdme/compare/v9.0.5...v10.0.0) (2024-12-13)

- feat!: v10 release ([#1113](https://github.com/readmeio/rdme/issues/1113)) ([f260a00](https://github.com/readmeio/rdme/commit/f260a004d53a4ece9d33236b1d66665cab3ba68e))

### BREAKING CHANGES

- `categories`, `custompages`, `docs` and `versions` have
  now been removed. Please use a bidirectional syncing workflow instead.
  Read more in [our migration
  guide](https://github.com/readmeio/rdme/tree/v10/documentation/migration-guide.md).
- `rdme openapi` has been replaced by `rdme openapi
upload`. Read more in [our migration
  guide](https://github.com/readmeio/rdme/tree/v10/documentation/migration-guide.md).

# [10.0.0-next.1](https://github.com/readmeio/rdme/compare/v9.0.5...v10.0.0-next.1) (2024-12-12)

- feat!: v10 release ([#1113](https://github.com/readmeio/rdme/issues/1113)) ([f260a00](https://github.com/readmeio/rdme/commit/f260a004d53a4ece9d33236b1d66665cab3ba68e))

### BREAKING CHANGES

- `categories`, `custompages`, `docs` and `versions` have
  now been removed. Please use a bidirectional syncing workflow instead.
  Read more in [our migration
  guide](https://github.com/readmeio/rdme/tree/v10/documentation/migration-guide.md).
- `rdme openapi` has been replaced by `rdme openapi
upload`. Read more in [our migration
  guide](https://github.com/readmeio/rdme/tree/v10/documentation/migration-guide.md).

## [9.0.5](https://github.com/readmeio/rdme/compare/v9.0.4...v9.0.5) (2024-12-12)

### Bug Fixes

- do not force push a tag called v9 ([df27049](https://github.com/readmeio/rdme/commit/df27049657ac0c55b019cac54a6d45195c330a6b))

## [9.0.5-next.1](https://github.com/readmeio/rdme/compare/v9.0.4...v9.0.5-next.1) (2024-12-12)

### Bug Fixes

- do not force push a tag called v9 ([df27049](https://github.com/readmeio/rdme/commit/df27049657ac0c55b019cac54a6d45195c330a6b))

## [9.0.4](https://github.com/readmeio/rdme/compare/v9.0.3...v9.0.4) (2024-12-12)

### Bug Fixes

- bring back [#1117](https://github.com/readmeio/rdme/issues/1117) without breaking everything ([#1120](https://github.com/readmeio/rdme/issues/1120)) ([d5d74c5](https://github.com/readmeio/rdme/commit/d5d74c5ac4200c1e0ceaf994f2ff71086894b2c3))
- **ci:** semantic-release workflow for v9 releases ([#1082](https://github.com/readmeio/rdme/issues/1082)) ([410daa7](https://github.com/readmeio/rdme/commit/410daa79655feb66ebb0afcafeefaa89e1f7dfe4))
- copy package.json file instead of symlinking ([1d56c21](https://github.com/readmeio/rdme/commit/1d56c21b0313fb0dcf0721294196b729eb2eaa49))
- openapi arg doc enhancements, refactors ([#1122](https://github.com/readmeio/rdme/issues/1122)) ([b83b233](https://github.com/readmeio/rdme/commit/b83b23337c09f053bf470bf4b41615353b1f3eae))

## [9.0.4-next.4](https://github.com/readmeio/rdme/compare/v9.0.4-next.3...v9.0.4-next.4) (2024-12-12)

### Bug Fixes

- **ci:** semantic-release workflow for v9 releases ([#1082](https://github.com/readmeio/rdme/issues/1082)) ([410daa7](https://github.com/readmeio/rdme/commit/410daa79655feb66ebb0afcafeefaa89e1f7dfe4))

## [9.0.4-next.3](https://github.com/readmeio/rdme/compare/v9.0.4-next.2...v9.0.4-next.3) (2024-12-12)

### Bug Fixes

- openapi arg doc enhancements, refactors ([#1122](https://github.com/readmeio/rdme/issues/1122)) ([b83b233](https://github.com/readmeio/rdme/commit/b83b23337c09f053bf470bf4b41615353b1f3eae))

## [9.0.4-next.2](https://github.com/readmeio/rdme/compare/v9.0.4-next.1...v9.0.4-next.2) (2024-12-11)

### Bug Fixes

- copy package.json file instead of symlinking ([1d56c21](https://github.com/readmeio/rdme/commit/1d56c21b0313fb0dcf0721294196b729eb2eaa49))

## [9.0.4-next.1](https://github.com/readmeio/rdme/compare/v9.0.3...v9.0.4-next.1) (2024-12-11)

### Bug Fixes

- bring back [#1117](https://github.com/readmeio/rdme/issues/1117) without breaking everything ([#1120](https://github.com/readmeio/rdme/issues/1120)) ([d5d74c5](https://github.com/readmeio/rdme/commit/d5d74c5ac4200c1e0ceaf994f2ff71086894b2c3))

## [9.0.3](https://github.com/readmeio/rdme/compare/v9.0.2...v9.0.3) (2024-12-11)

### Bug Fixes

- revert [#1117](https://github.com/readmeio/rdme/issues/1117) ([#1119](https://github.com/readmeio/rdme/issues/1119)) ([c20cc3c](https://github.com/readmeio/rdme/commit/c20cc3cf89a4e108efa485e46c26e8bfb7ba68d6))

## [9.0.3-next.1](https://github.com/readmeio/rdme/compare/v9.0.2...v9.0.3-next.1) (2024-12-11)

### Bug Fixes

- revert [#1117](https://github.com/readmeio/rdme/issues/1117) ([#1119](https://github.com/readmeio/rdme/issues/1119)) ([c20cc3c](https://github.com/readmeio/rdme/commit/c20cc3cf89a4e108efa485e46c26e8bfb7ba68d6))

## [9.0.2](https://github.com/readmeio/rdme/compare/v9.0.1...v9.0.2) (2024-12-11)

### Bug Fixes

- **autocomplete:** bad alias ([#1118](https://github.com/readmeio/rdme/issues/1118)) ([5b8d928](https://github.com/readmeio/rdme/commit/5b8d9286e891b1bc5cfbcfce1a1862cb8dbdf2b4))
- remove import attributes ([#1117](https://github.com/readmeio/rdme/issues/1117)) ([e662654](https://github.com/readmeio/rdme/commit/e66265486cac80f79c79f8594b7c60862fadbe12)), closes [#1115](https://github.com/readmeio/rdme/issues/1115) [/github.com/readmeio/rdme/pull/1115#issuecomment-2532123627](https://github.com//github.com/readmeio/rdme/pull/1115/issues/issuecomment-2532123627)

## [9.0.2-next.2](https://github.com/readmeio/rdme/compare/v9.0.2-next.1...v9.0.2-next.2) (2024-12-10)

### Bug Fixes

- **autocomplete:** bad alias ([#1118](https://github.com/readmeio/rdme/issues/1118)) ([5b8d928](https://github.com/readmeio/rdme/commit/5b8d9286e891b1bc5cfbcfce1a1862cb8dbdf2b4))

## [9.0.2-next.1](https://github.com/readmeio/rdme/compare/v9.0.1...v9.0.2-next.1) (2024-12-10)

### Bug Fixes

- remove import attributes ([#1117](https://github.com/readmeio/rdme/issues/1117)) ([e662654](https://github.com/readmeio/rdme/commit/e66265486cac80f79c79f8594b7c60862fadbe12)), closes [#1115](https://github.com/readmeio/rdme/issues/1115) [/github.com/readmeio/rdme/pull/1115#issuecomment-2532123627](https://github.com//github.com/readmeio/rdme/pull/1115/issues/issuecomment-2532123627)

## [9.0.1](https://github.com/readmeio/rdme/compare/v9.0.0...v9.0.1) (2024-12-09)

### Bug Fixes

- executable issue for linux users ([#1115](https://github.com/readmeio/rdme/issues/1115)) ([4319fb5](https://github.com/readmeio/rdme/commit/4319fb514d6ee9b4bbdbd44868df05144bd6acee))
- repository URL fix ([2103a29](https://github.com/readmeio/rdme/commit/2103a294f8382ad60d7aec34c4b5d168ae9e06a4))

## [9.0.1-next.2](https://github.com/readmeio/rdme/compare/v9.0.1-next.1...v9.0.1-next.2) (2024-12-09)

### Bug Fixes

- executable issue for linux users ([#1115](https://github.com/readmeio/rdme/issues/1115)) ([4319fb5](https://github.com/readmeio/rdme/commit/4319fb514d6ee9b4bbdbd44868df05144bd6acee))

## [9.0.1-next.1](https://github.com/readmeio/rdme/compare/v9.0.0...v9.0.1-next.1) (2024-12-06)

### Bug Fixes

- repository URL fix ([2103a29](https://github.com/readmeio/rdme/commit/2103a294f8382ad60d7aec34c4b5d168ae9e06a4))

# [9.0.0](https://github.com/readmeio/rdme/compare/v8.6.6...v9.0.0) (2024-12-06)

- feat!: deprecation notices for non-readme-refactored commands ([#1099](https://github.com/readmeio/rdme/issues/1099)) ([732e32b](https://github.com/readmeio/rdme/commit/732e32bbccd1deb4a1f44d9ce0d7befc234e7c40))
- feat!: drop node 18 ([#1085](https://github.com/readmeio/rdme/issues/1085)) ([ebc2ac0](https://github.com/readmeio/rdme/commit/ebc2ac03fb2781c667f0da7d70c92ce8eda8ce7d))
- feat!: final v9 touchups ([#1106](https://github.com/readmeio/rdme/issues/1106)) ([15447c5](https://github.com/readmeio/rdme/commit/15447c52b414b97345b33ff7e17007fdd2fde106)), closes [#1107](https://github.com/readmeio/rdme/issues/1107)
- feat!: oclif (take 2) ([#1068](https://github.com/readmeio/rdme/issues/1068)) ([5e05f93](https://github.com/readmeio/rdme/commit/5e05f9381ff92441b95e49fcf6b369ed74b62a2e)), closes [#962](https://github.com/readmeio/rdme/issues/962) [#1067](https://github.com/readmeio/rdme/issues/1067) [/github.com/readmeio/rdme/blob/d01d76fe3c2e4a98b4f5c415be03e589fbe3b56e/.releaserc.yml#L30](https://github.com//github.com/readmeio/rdme/blob/d01d76fe3c2e4a98b4f5c415be03e589fbe3b56e/.releaserc.yml/issues/L30) [#1067](https://github.com/readmeio/rdme/issues/1067)
- feat!: remove `validate`, deprecate/hide `open` ([#1072](https://github.com/readmeio/rdme/issues/1072)) ([f1b46f6](https://github.com/readmeio/rdme/commit/f1b46f6ef1593f81b5bb61b7890aa52e826b58d7))
- feat!: switch topic separator to space ([#1100](https://github.com/readmeio/rdme/issues/1100)) ([13eb8ab](https://github.com/readmeio/rdme/commit/13eb8abfd29d678e95c9e7ef52ccc22575386519))

### Bug Fixes

- add better debugging for fetch failures ([a17f8da](https://github.com/readmeio/rdme/commit/a17f8da51ddc9e57b734b5c46441cd833052ed90))
- add GITHUB_TOKEN ([e106e10](https://github.com/readmeio/rdme/commit/e106e1047c9ec0e47b3b3812783d2e44dddbe9bd))
- attempt to use semantic-release/github instead of `gh` ([331d28b](https://github.com/readmeio/rdme/commit/331d28bc1e9f0f2b57a4d8d39f2ebaf6bf64896a))
- build `dist-gha/` files with every release ([f42392b](https://github.com/readmeio/rdme/commit/f42392b5141d82df2acfa10df82989fe4832b36f))
- bump semantic-release versions ([21efc66](https://github.com/readmeio/rdme/commit/21efc66eef0ff063366e3ad1394fedf5170b1d94))
- debug properly ([#1078](https://github.com/readmeio/rdme/issues/1078)) ([5de0a4f](https://github.com/readmeio/rdme/commit/5de0a4f48668b45a4e7ae17ea11afc6bf5104d19))
- **deps:** bump more deps ([#1042](https://github.com/readmeio/rdme/issues/1042)) ([786a000](https://github.com/readmeio/rdme/commit/786a000ff51ccf550f0a29c1bee290f4b2494c4c))
- empty commit to trigger build ([51c1566](https://github.com/readmeio/rdme/commit/51c1566c2c504e5d93d2d864df64cad0625c70dc))
- empty commit to trigger build ([76efb7e](https://github.com/readmeio/rdme/commit/76efb7e01f8b5df0a14b9b68bdc50443be8f13d1))
- empty commit to trigger release ([3604f2a](https://github.com/readmeio/rdme/commit/3604f2af4aaec9ee62ebb92a8d24b6276d23b6e8))
- fixed debug script ([#908](https://github.com/readmeio/rdme/issues/908)) ([82c3541](https://github.com/readmeio/rdme/commit/82c354154fa928c4cb95f6edae1290deb339f783))
- hide `ExperimentalWarning` ([#901](https://github.com/readmeio/rdme/issues/901)) ([f9b5679](https://github.com/readmeio/rdme/commit/f9b56798ca4e30b18db932051ddab5dce35c49b5))
- **npm:** tweak npm lifecycle scripts ([#1073](https://github.com/readmeio/rdme/issues/1073)) ([35534db](https://github.com/readmeio/rdme/commit/35534dbe7228a75b49408bf4db3fcfb31091358a))
- oclif-friendly error logging ([#1080](https://github.com/readmeio/rdme/issues/1080)) ([73c5f4c](https://github.com/readmeio/rdme/commit/73c5f4cd9e32c9f755915f6d670c8f36a64db453))
- **openapi:** add spinner catch statement ([#961](https://github.com/readmeio/rdme/issues/961)) ([4669b29](https://github.com/readmeio/rdme/commit/4669b29120b27962b24a59a4cbacfcb792eaefc0))
- **release:** track `dist-gha` assets properly ([b0934cb](https://github.com/readmeio/rdme/commit/b0934cb25143aa2097ba3ef9f60d9311365a3695))
- **release:** track changes to commands doc directory ([78b6554](https://github.com/readmeio/rdme/commit/78b6554e2d7b1596b020c5dadce1c9dd72345fdc))
- swap out ts-node for tsx ([16f64b3](https://github.com/readmeio/rdme/commit/16f64b38b53b7011f2fae68b0a71138cb8a188d6))
- Update LICENSE for 2024 ([#963](https://github.com/readmeio/rdme/issues/963)) ([23cf44b](https://github.com/readmeio/rdme/commit/23cf44b0daa3078d83a0ebb4050fb41f3340ed2d))
- use newest import attributes syntax ([#993](https://github.com/readmeio/rdme/issues/993)) ([d76c0ae](https://github.com/readmeio/rdme/commit/d76c0ae7933bb16e5bf6a21086b718911fc2cd4d)), closes [/github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V20.md#2023-11-22-version-20100](https://github.com//github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V20.md/issues/2023-11-22-version-20100)
- **versions/update:** various edge cases ([#965](https://github.com/readmeio/rdme/issues/965)) ([580e307](https://github.com/readmeio/rdme/commit/580e307caecb04281c2083169ce3dbfb937086b3))

### chore

- type fixes for tests ([#903](https://github.com/readmeio/rdme/issues/903)) ([d423b4c](https://github.com/readmeio/rdme/commit/d423b4ceb15f5726bb5efed22a4a9cd6e5dfa9f9))

### Code Refactoring

- remove `oas`, `swagger`, `docs:edit` ([#902](https://github.com/readmeio/rdme/issues/902)) ([9107d15](https://github.com/readmeio/rdme/commit/9107d15770532de98156b7407c7f274ba7ea28cf))

### Features

- add `@oclif/plugin-not-found`, other cleanups ([#1074](https://github.com/readmeio/rdme/issues/1074)) ([6529b03](https://github.com/readmeio/rdme/commit/6529b0317db5dcda0ba2d2acbf5e3f21cff7dba0))
- add `title` flag to `openapi:convert` ([#1071](https://github.com/readmeio/rdme/issues/1071)) ([1d71f3f](https://github.com/readmeio/rdme/commit/1d71f3ff3db022bf81a5c6ec9d9eceb42d093961)), closes [#1068](https://github.com/readmeio/rdme/issues/1068)
- convert to ESM (breaking change) ([#856](https://github.com/readmeio/rdme/issues/856)) ([84b8571](https://github.com/readmeio/rdme/commit/84b8571a31c442288d47c07c57524eae643f9f13)), closes [/www.stefanjudis.com/snippets/how-to-import-json-files-in-es-modules-node-js/#option-1](https://github.com//www.stefanjudis.com/snippets/how-to-import-json-files-in-es-modules-node-js//issues/option-1) [1#L228](https://github.com/1/issues/L228)
- **fetch:** use undici + `ProxyAgent` ([#1000](https://github.com/readmeio/rdme/issues/1000)) ([9da7132](https://github.com/readmeio/rdme/commit/9da7132b71a7a64ef94ed0376fe379e7bffa8f9a)), closes [#999](https://github.com/readmeio/rdme/issues/999)
- **openapi/convert:** support openapi in convert command ([#941](https://github.com/readmeio/rdme/issues/941)) ([a33bbeb](https://github.com/readmeio/rdme/commit/a33bbeb1155095f20b01cda18f2c32e9c001b428))
- revamped `oclif`-powered docs ([#1081](https://github.com/readmeio/rdme/issues/1081)) ([8a2833b](https://github.com/readmeio/rdme/commit/8a2833b93bc248c9634524462c4c54d5dc3fbb71))
- sort when syncing by parent ([#973](https://github.com/readmeio/rdme/issues/973)) ([9795840](https://github.com/readmeio/rdme/commit/97958402f80120e60a791e4b73f54d6f3c03595c))
- support `README_API_KEY` env var ([#950](https://github.com/readmeio/rdme/issues/950)) ([bcf3f18](https://github.com/readmeio/rdme/commit/bcf3f1872c0eb416d00a2d9ed434c040c9b7fbe9))
- support node 18 and up ([#900](https://github.com/readmeio/rdme/issues/900)) ([a217904](https://github.com/readmeio/rdme/commit/a2179048bd7d76d9177df0848b56c524eff50b13))
- **test:** moving unit tests over to vitest ([#857](https://github.com/readmeio/rdme/issues/857)) ([36d561b](https://github.com/readmeio/rdme/commit/36d561bba08593fb54b8473b5782d12ad436b98e)), closes [#870](https://github.com/readmeio/rdme/issues/870)
- use `actions/checkout@v4` everywhere ([#895](https://github.com/readmeio/rdme/issues/895)) ([d30b71c](https://github.com/readmeio/rdme/commit/d30b71cf39caa30da9ba94822f55e828f1a2bdc3))
- **versions:** flag parity with API, copy fixes ([#906](https://github.com/readmeio/rdme/issues/906)) ([d424d9f](https://github.com/readmeio/rdme/commit/d424d9feef8bcb55f4a2a25fca19d25ad7b7e697))

### BREAKING CHANGES

- `rdme openapi` is deprecated and will be replaced in
  `rdme@10` by a command with a simpler flag setup based on community
  feedback.
- deprecates commands that are not supported in ReadMe
  Refactored. For more information, please visit our migration guide:
  https://github.com/readmeio/rdme/tree/v9/documentation/migration-guide.md

## 🧬 QA & Testing

Does the copy in these deprecation warnings make sense to you? Note that
the links will be broken for now since we haven't tagged a proper v9
release yet, but that will be fixed once this release is out!

- the topic separator (i.e., what separates a command
  from its subcommand) has changed from a colon to a space by default. For
  example, `rdme openapi:validate` is now `rdme openapi validate`. The
  colon topic separator will continue to be supported so there is no need
  to change any existing commands, but all documentation and help screens
  will reflect the space topic separator.

## 🧬 QA & Testing

Do tests still pass?

- dropping support for Node.js v18. The minimum required
  Node.js version is v20.10.0.
- `rdme validate` has been removed, use `rdme
openapi:validate` instead.
- `rdme open` is now deprecated

also updates our docs accordingly

- the `rdme` GitHub Actions is now a [the `node20` JavaScript action](https://docs.github.com/en/actions/sharing-automations/creating-actions/metadata-syntax-for-github-actions#runs-for-javascript-actions) rather than [a Docker container action](https://docs.github.com/en/actions/sharing-automations/creating-actions/metadata-syntax-for-github-actions#runs-for-docker-container-actions).
- `rdme` is now powered by [`oclif`](https://oclif.io/). The formatting and content of certain error messages and outputs may have changed. Please continue to only utilize exit codes to determine command successes/failures.

completed tasks:

- [x] a handful of tests are still failing, hoping that
      https://github.com/oclif/test/pull/652 gets merged in)
- [x] github actions dry runs are failing (but i got them working in

* **versions:** this flips the `isPublic` flag to `hidden`.
* removes several deprecated commands

* chore: knip cleanup

* chore: type fixes for tests
* removes several deprecated commands
* Node.js >= 18 required

# [9.0.0-next.36](https://github.com/readmeio/rdme/compare/v9.0.0-next.35...v9.0.0-next.36) (2024-12-06)

- feat!: final v9 touchups ([#1106](https://github.com/readmeio/rdme/issues/1106)) ([15447c5](https://github.com/readmeio/rdme/commit/15447c52b414b97345b33ff7e17007fdd2fde106)), closes [#1107](https://github.com/readmeio/rdme/issues/1107)

### BREAKING CHANGES

- `rdme openapi` is deprecated and will be replaced in
  `rdme@10` by a command with a simpler flag setup based on community
  feedback.

# [9.0.0-next.35](https://github.com/readmeio/rdme/compare/v9.0.0-next.34...v9.0.0-next.35) (2024-12-05)

- feat!: deprecation notices for non-readme-refactored commands ([#1099](https://github.com/readmeio/rdme/issues/1099)) ([732e32b](https://github.com/readmeio/rdme/commit/732e32bbccd1deb4a1f44d9ce0d7befc234e7c40))

### BREAKING CHANGES

- deprecates commands that are not supported in ReadMe
  Refactored. For more information, please visit our migration guide:
  https://github.com/readmeio/rdme/tree/v9/documentation/migration-guide.md

## 🧬 QA & Testing

Does the copy in these deprecation warnings make sense to you? Note that
the links will be broken for now since we haven't tagged a proper v9
release yet, but that will be fixed once this release is out!

# [9.0.0-next.34](https://github.com/readmeio/rdme/compare/v9.0.0-next.33...v9.0.0-next.34) (2024-12-05)

- feat!: switch topic separator to space ([#1100](https://github.com/readmeio/rdme/issues/1100)) ([13eb8ab](https://github.com/readmeio/rdme/commit/13eb8abfd29d678e95c9e7ef52ccc22575386519))

### BREAKING CHANGES

- the topic separator (i.e., what separates a command
  from its subcommand) has changed from a colon to a space by default. For
  example, `rdme openapi:validate` is now `rdme openapi validate`. The
  colon topic separator will continue to be supported so there is no need
  to change any existing commands, but all documentation and help screens
  will reflect the space topic separator.

## 🧬 QA & Testing

Do tests still pass?

# [9.0.0-next.33](https://github.com/readmeio/rdme/compare/v9.0.0-next.32...v9.0.0-next.33) (2024-12-02)

- feat!: drop node 18 ([#1085](https://github.com/readmeio/rdme/issues/1085)) ([ebc2ac0](https://github.com/readmeio/rdme/commit/ebc2ac03fb2781c667f0da7d70c92ce8eda8ce7d))

### BREAKING CHANGES

- dropping support for Node.js v18. The minimum required
  Node.js version is v20.10.0.

# [9.0.0-next.32](https://github.com/readmeio/rdme/compare/v9.0.0-next.31...v9.0.0-next.32) (2024-11-22)

### Bug Fixes

- **release:** track changes to commands doc directory ([78b6554](https://github.com/readmeio/rdme/commit/78b6554e2d7b1596b020c5dadce1c9dd72345fdc))

# [9.0.0-next.31](https://github.com/readmeio/rdme/compare/v9.0.0-next.30...v9.0.0-next.31) (2024-11-22)

### Features

- revamped `oclif`-powered docs ([#1081](https://github.com/readmeio/rdme/issues/1081)) ([8a2833b](https://github.com/readmeio/rdme/commit/8a2833b93bc248c9634524462c4c54d5dc3fbb71))

# [9.0.0-next.30](https://github.com/readmeio/rdme/compare/v9.0.0-next.29...v9.0.0-next.30) (2024-11-21)

### Bug Fixes

- **release:** track `dist-gha` assets properly ([b0934cb](https://github.com/readmeio/rdme/commit/b0934cb25143aa2097ba3ef9f60d9311365a3695))

# [9.0.0-next.29](https://github.com/readmeio/rdme/compare/v9.0.0-next.28...v9.0.0-next.29) (2024-11-21)

### Bug Fixes

- oclif-friendly error logging ([#1080](https://github.com/readmeio/rdme/issues/1080)) ([73c5f4c](https://github.com/readmeio/rdme/commit/73c5f4cd9e32c9f755915f6d670c8f36a64db453))

# [9.0.0-next.28](https://github.com/readmeio/rdme/compare/v9.0.0-next.27...v9.0.0-next.28) (2024-11-21)

### Bug Fixes

- debug properly ([#1078](https://github.com/readmeio/rdme/issues/1078)) ([5de0a4f](https://github.com/readmeio/rdme/commit/5de0a4f48668b45a4e7ae17ea11afc6bf5104d19))

# [9.0.0-next.27](https://github.com/readmeio/rdme/compare/v9.0.0-next.26...v9.0.0-next.27) (2024-11-19)

### Features

- add `@oclif/plugin-not-found`, other cleanups ([#1074](https://github.com/readmeio/rdme/issues/1074)) ([6529b03](https://github.com/readmeio/rdme/commit/6529b0317db5dcda0ba2d2acbf5e3f21cff7dba0))

# [9.0.0-next.26](https://github.com/readmeio/rdme/compare/v9.0.0-next.25...v9.0.0-next.26) (2024-11-19)

### Bug Fixes

- build `dist-gha/` files with every release ([f42392b](https://github.com/readmeio/rdme/commit/f42392b5141d82df2acfa10df82989fe4832b36f))

# [9.0.0-next.25](https://github.com/readmeio/rdme/compare/v9.0.0-next.24...v9.0.0-next.25) (2024-11-19)

### Bug Fixes

- **npm:** tweak npm lifecycle scripts ([#1073](https://github.com/readmeio/rdme/issues/1073)) ([35534db](https://github.com/readmeio/rdme/commit/35534dbe7228a75b49408bf4db3fcfb31091358a))

# [9.0.0-next.24](https://github.com/readmeio/rdme/compare/v9.0.0-next.23...v9.0.0-next.24) (2024-11-19)

- feat!: remove `validate`, deprecate/hide `open` ([#1072](https://github.com/readmeio/rdme/issues/1072)) ([f1b46f6](https://github.com/readmeio/rdme/commit/f1b46f6ef1593f81b5bb61b7890aa52e826b58d7))

### BREAKING CHANGES

- `rdme validate` has been removed, use `rdme
openapi:validate` instead.
- `rdme open` is now deprecated

also updates our docs accordingly

# [9.0.0-next.23](https://github.com/readmeio/rdme/compare/v9.0.0-next.22...v9.0.0-next.23) (2024-11-19)

### Features

- add `title` flag to `openapi:convert` ([#1071](https://github.com/readmeio/rdme/issues/1071)) ([1d71f3f](https://github.com/readmeio/rdme/commit/1d71f3ff3db022bf81a5c6ec9d9eceb42d093961)), closes [#1068](https://github.com/readmeio/rdme/issues/1068)

# [9.0.0-next.22](https://github.com/readmeio/rdme/compare/v9.0.0-next.21...v9.0.0-next.22) (2024-11-19)

- feat!: oclif (take 2) ([#1068](https://github.com/readmeio/rdme/issues/1068)) ([5e05f93](https://github.com/readmeio/rdme/commit/5e05f9381ff92441b95e49fcf6b369ed74b62a2e)), closes [#962](https://github.com/readmeio/rdme/issues/962) [#1067](https://github.com/readmeio/rdme/issues/1067) [/github.com/readmeio/rdme/blob/d01d76fe3c2e4a98b4f5c415be03e589fbe3b56e/.releaserc.yml#L30](https://github.com//github.com/readmeio/rdme/blob/d01d76fe3c2e4a98b4f5c415be03e589fbe3b56e/.releaserc.yml/issues/L30) [#1067](https://github.com/readmeio/rdme/issues/1067)

### BREAKING CHANGES

- the `rdme` GitHub Actions is now a [the `node20` JavaScript action](https://docs.github.com/en/actions/sharing-automations/creating-actions/metadata-syntax-for-github-actions#runs-for-javascript-actions) rather than [a Docker container action](https://docs.github.com/en/actions/sharing-automations/creating-actions/metadata-syntax-for-github-actions#runs-for-docker-container-actions).
- `rdme` is now powered by [`oclif`](https://oclif.io/). The formatting and content of certain error messages and outputs may have changed. Please continue to only utilize exit codes to determine command successes/failures.

completed tasks:

- [x] a handful of tests are still failing, hoping that
      https://github.com/oclif/test/pull/652 gets merged in)
- [x] github actions dry runs are failing (but i got them working in

# [9.0.0-next.21](https://github.com/readmeio/rdme/compare/v9.0.0-next.20...v9.0.0-next.21) (2024-11-18)

### Bug Fixes

- add GITHUB_TOKEN ([e106e10](https://github.com/readmeio/rdme/commit/e106e1047c9ec0e47b3b3812783d2e44dddbe9bd))
- attempt to use semantic-release/github instead of `gh` ([331d28b](https://github.com/readmeio/rdme/commit/331d28bc1e9f0f2b57a4d8d39f2ebaf6bf64896a))

# [9.0.0-next.20](https://github.com/readmeio/rdme/compare/v9.0.0-next.19...v9.0.0-next.20) (2024-11-18)

### Bug Fixes

- bump semantic-release versions ([21efc66](https://github.com/readmeio/rdme/commit/21efc66eef0ff063366e3ad1394fedf5170b1d94))

# [9.0.0-next.19](https://github.com/readmeio/rdme/compare/v9.0.0-next.18...v9.0.0-next.19) (2024-11-09)

### Bug Fixes

- empty commit to trigger build ([76efb7e](https://github.com/readmeio/rdme/commit/76efb7e01f8b5df0a14b9b68bdc50443be8f13d1))

# [9.0.0-next.18](https://github.com/readmeio/rdme/compare/v9.0.0-next.17...v9.0.0-next.18) (2024-09-10)

### Bug Fixes

- **deps:** bump more deps ([#1042](https://github.com/readmeio/rdme/issues/1042)) ([786a000](https://github.com/readmeio/rdme/commit/786a000ff51ccf550f0a29c1bee290f4b2494c4c))

# [9.0.0-next.17](https://github.com/readmeio/rdme/compare/v9.0.0-next.16...v9.0.0-next.17) (2024-05-29)

### Bug Fixes

- empty commit to trigger release ([3604f2a](https://github.com/readmeio/rdme/commit/3604f2af4aaec9ee62ebb92a8d24b6276d23b6e8))

# [9.0.0-next.16](https://github.com/readmeio/rdme/compare/v9.0.0-next.15...v9.0.0-next.16) (2024-05-14)

### Bug Fixes

- add better debugging for fetch failures ([a17f8da](https://github.com/readmeio/rdme/commit/a17f8da51ddc9e57b734b5c46441cd833052ed90))

# [9.0.0-next.15](https://github.com/readmeio/rdme/compare/v9.0.0-next.14...v9.0.0-next.15) (2024-05-07)

### Features

- **fetch:** use undici + `ProxyAgent` ([#1000](https://github.com/readmeio/rdme/issues/1000)) ([9da7132](https://github.com/readmeio/rdme/commit/9da7132b71a7a64ef94ed0376fe379e7bffa8f9a)), closes [#999](https://github.com/readmeio/rdme/issues/999)

# [9.0.0-next.14](https://github.com/readmeio/rdme/compare/v9.0.0-next.13...v9.0.0-next.14) (2024-04-30)

### Bug Fixes

- swap out ts-node for tsx ([16f64b3](https://github.com/readmeio/rdme/commit/16f64b38b53b7011f2fae68b0a71138cb8a188d6))

# [9.0.0-next.13](https://github.com/readmeio/rdme/compare/v9.0.0-next.12...v9.0.0-next.13) (2024-04-24)

### Bug Fixes

- use newest import attributes syntax ([#993](https://github.com/readmeio/rdme/issues/993)) ([d76c0ae](https://github.com/readmeio/rdme/commit/d76c0ae7933bb16e5bf6a21086b718911fc2cd4d)), closes [/github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V20.md#2023-11-22-version-20100](https://github.com//github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V20.md/issues/2023-11-22-version-20100)

# [9.0.0-next.12](https://github.com/readmeio/rdme/compare/v9.0.0-next.11...v9.0.0-next.12) (2024-03-07)

### Bug Fixes

- **versions/update:** various edge cases ([#965](https://github.com/readmeio/rdme/issues/965)) ([580e307](https://github.com/readmeio/rdme/commit/580e307caecb04281c2083169ce3dbfb937086b3))

# [9.0.0-next.11](https://github.com/readmeio/rdme/compare/v9.0.0-next.10...v9.0.0-next.11) (2024-02-15)

### Features

- sort when syncing by parent ([#973](https://github.com/readmeio/rdme/issues/973)) ([9795840](https://github.com/readmeio/rdme/commit/97958402f80120e60a791e4b73f54d6f3c03595c))

# [9.0.0-next.10](https://github.com/readmeio/rdme/compare/v9.0.0-next.9...v9.0.0-next.10) (2024-01-16)

### Bug Fixes

- Update LICENSE for 2024 ([#963](https://github.com/readmeio/rdme/issues/963)) ([23cf44b](https://github.com/readmeio/rdme/commit/23cf44b0daa3078d83a0ebb4050fb41f3340ed2d))

# [9.0.0-next.9](https://github.com/readmeio/rdme/compare/v9.0.0-next.8...v9.0.0-next.9) (2024-01-09)

### Bug Fixes

- **openapi:** add spinner catch statement ([#961](https://github.com/readmeio/rdme/issues/961)) ([4669b29](https://github.com/readmeio/rdme/commit/4669b29120b27962b24a59a4cbacfcb792eaefc0))

# [9.0.0-next.8](https://github.com/readmeio/rdme/compare/v9.0.0-next.7...v9.0.0-next.8) (2023-12-05)

### Features

- support `README_API_KEY` env var ([#950](https://github.com/readmeio/rdme/issues/950)) ([bcf3f18](https://github.com/readmeio/rdme/commit/bcf3f1872c0eb416d00a2d9ed434c040c9b7fbe9))

# [9.0.0-next.7](https://github.com/readmeio/rdme/compare/v9.0.0-next.6...v9.0.0-next.7) (2023-11-21)

### Features

- **openapi/convert:** support openapi in convert command ([#941](https://github.com/readmeio/rdme/issues/941)) ([a33bbeb](https://github.com/readmeio/rdme/commit/a33bbeb1155095f20b01cda18f2c32e9c001b428))

# [9.0.0-next.6](https://github.com/readmeio/rdme/compare/v9.0.0-next.5...v9.0.0-next.6) (2023-09-26)

### Bug Fixes

- fixed debug script ([#908](https://github.com/readmeio/rdme/issues/908)) ([82c3541](https://github.com/readmeio/rdme/commit/82c354154fa928c4cb95f6edae1290deb339f783))

# [9.0.0-next.5](https://github.com/readmeio/rdme/compare/v9.0.0-next.4...v9.0.0-next.5) (2023-09-15)

### Features

- **versions:** flag parity with API, copy fixes ([#906](https://github.com/readmeio/rdme/issues/906)) ([d424d9f](https://github.com/readmeio/rdme/commit/d424d9feef8bcb55f4a2a25fca19d25ad7b7e697))

### BREAKING CHANGES

- **versions:** this flips the `isPublic` flag to `hidden`.

# [9.0.0-next.4](https://github.com/readmeio/rdme/compare/v9.0.0-next.3...v9.0.0-next.4) (2023-09-15)

### chore

- type fixes for tests ([#903](https://github.com/readmeio/rdme/issues/903)) ([d423b4c](https://github.com/readmeio/rdme/commit/d423b4ceb15f5726bb5efed22a4a9cd6e5dfa9f9))

### BREAKING CHANGES

- removes several deprecated commands

- chore: knip cleanup

- chore: type fixes for tests

# [9.0.0-next.3](https://github.com/readmeio/rdme/compare/v9.0.0-next.2...v9.0.0-next.3) (2023-09-14)

### Code Refactoring

- remove `oas`, `swagger`, `docs:edit` ([#902](https://github.com/readmeio/rdme/issues/902)) ([9107d15](https://github.com/readmeio/rdme/commit/9107d15770532de98156b7407c7f274ba7ea28cf))

### BREAKING CHANGES

- removes several deprecated commands

# [9.0.0-next.2](https://github.com/readmeio/rdme/compare/v9.0.0-next.1...v9.0.0-next.2) (2023-09-14)

### Bug Fixes

- hide `ExperimentalWarning` ([#901](https://github.com/readmeio/rdme/issues/901)) ([f9b5679](https://github.com/readmeio/rdme/commit/f9b56798ca4e30b18db932051ddab5dce35c49b5))

# [9.0.0-next.1](https://github.com/readmeio/rdme/compare/v8.7.0-next.3...v9.0.0-next.1) (2023-09-14)

### Features

- support node 18 and up ([#900](https://github.com/readmeio/rdme/issues/900)) ([a217904](https://github.com/readmeio/rdme/commit/a2179048bd7d76d9177df0848b56c524eff50b13))

### BREAKING CHANGES

- Node.js >= 18 required

# [8.7.0-next.3](https://github.com/readmeio/rdme/compare/v8.7.0-next.2...v8.7.0-next.3) (2023-09-14)

### Features

- convert to ESM (breaking change) ([#856](https://github.com/readmeio/rdme/issues/856)) ([84b8571](https://github.com/readmeio/rdme/commit/84b8571a31c442288d47c07c57524eae643f9f13)), closes [/www.stefanjudis.com/snippets/how-to-import-json-files-in-es-modules-node-js/#option-1](https://github.com//www.stefanjudis.com/snippets/how-to-import-json-files-in-es-modules-node-js//issues/option-1) [1#L228](https://github.com/1/issues/L228)

# [8.7.0-next.2](https://github.com/readmeio/rdme/compare/v8.7.0-next.1...v8.7.0-next.2) (2023-09-13)

### Features

- use `actions/checkout@v4` everywhere ([#895](https://github.com/readmeio/rdme/issues/895)) ([d30b71c](https://github.com/readmeio/rdme/commit/d30b71cf39caa30da9ba94822f55e828f1a2bdc3))

# [8.7.0-next.1](https://github.com/readmeio/rdme/compare/v8.6.6...v8.7.0-next.1) (2023-09-07)

### Features

- **test:** moving unit tests over to vitest ([#857](https://github.com/readmeio/rdme/issues/857)) ([36d561b](https://github.com/readmeio/rdme/commit/36d561bba08593fb54b8473b5782d12ad436b98e)), closes [#870](https://github.com/readmeio/rdme/issues/870)

## [8.6.6](https://github.com/readmeio/rdme/compare/v8.6.5...v8.6.6) (2023-08-24)

### Bug Fixes

- **versions:** fix ability to set main version ([#872](https://github.com/readmeio/rdme/issues/872)) ([ba7ea03](https://github.com/readmeio/rdme/commit/ba7ea03a8eb63eab09ab40ad46352504a7dc0134))

## [8.6.6-next.1](https://github.com/readmeio/rdme/compare/v8.6.5...v8.6.6-next.1) (2023-08-24)

### Bug Fixes

- **versions:** fix ability to set main version ([#872](https://github.com/readmeio/rdme/issues/872)) ([ba7ea03](https://github.com/readmeio/rdme/commit/ba7ea03a8eb63eab09ab40ad46352504a7dc0134))

## [8.6.5](https://github.com/readmeio/rdme/compare/v8.6.4...v8.6.5) (2023-08-21)

### Bug Fixes

- **deps:** upgrading out of date deps ([#836](https://github.com/readmeio/rdme/issues/836)) ([8600554](https://github.com/readmeio/rdme/commit/86005541815b1810f2483f15a2bd579e14b82619))
- **npm:** revert shrinkwrap changes ([#824](https://github.com/readmeio/rdme/issues/824)) ([f96e6dc](https://github.com/readmeio/rdme/commit/f96e6dc33813e9a2db0474c1bac652cfca3c0e54))
- **openapi/inspect:** small url formatting error ([#855](https://github.com/readmeio/rdme/issues/855)) ([c54e289](https://github.com/readmeio/rdme/commit/c54e2896f253004563a29c3b42bde1f201f1e180))
- **reducer:** quirk with security schemes sometimes getting removed ([#867](https://github.com/readmeio/rdme/issues/867)) ([be2e037](https://github.com/readmeio/rdme/commit/be2e0370ce9fb29e6b56d6739a37449ecf0af8a7))
- **security:** don't publish certain files to npm ([a83fe1c](https://github.com/readmeio/rdme/commit/a83fe1cb94765f0e333374b0e6799f28c3268167)), closes [/socket.dev/npm/package/rdme/files/8.6.5-next.2/bin/docker.js#T167-182](https://github.com//socket.dev/npm/package/rdme/files/8.6.5-next.2/bin/docker.js/issues/T167-182)
- typo ([#852](https://github.com/readmeio/rdme/issues/852)) ([26c10e5](https://github.com/readmeio/rdme/commit/26c10e59415afbd32dc13f5438c8fd5a1747e22e))
- **versions:** general refactors to handle flag edge cases ([#861](https://github.com/readmeio/rdme/issues/861)) ([e316139](https://github.com/readmeio/rdme/commit/e31613915aaa383e49e949c6aac40b950f7bf9cf))

## [8.6.5-next.7](https://github.com/readmeio/rdme/compare/v8.6.5-next.6...v8.6.5-next.7) (2023-08-18)

### Bug Fixes

- **reducer:** quirk with security schemes sometimes getting removed ([#867](https://github.com/readmeio/rdme/issues/867)) ([be2e037](https://github.com/readmeio/rdme/commit/be2e0370ce9fb29e6b56d6739a37449ecf0af8a7))

## [8.6.5-next.6](https://github.com/readmeio/rdme/compare/v8.6.5-next.5...v8.6.5-next.6) (2023-08-18)

### Bug Fixes

- **versions:** general refactors to handle flag edge cases ([#861](https://github.com/readmeio/rdme/issues/861)) ([e316139](https://github.com/readmeio/rdme/commit/e31613915aaa383e49e949c6aac40b950f7bf9cf))

## [8.6.5-next.5](https://github.com/readmeio/rdme/compare/v8.6.5-next.4...v8.6.5-next.5) (2023-08-10)

### Bug Fixes

- **openapi/inspect:** small url formatting error ([#855](https://github.com/readmeio/rdme/issues/855)) ([c54e289](https://github.com/readmeio/rdme/commit/c54e2896f253004563a29c3b42bde1f201f1e180))

## [8.6.5-next.4](https://github.com/readmeio/rdme/compare/v8.6.5-next.3...v8.6.5-next.4) (2023-08-02)

### Bug Fixes

- typo ([#852](https://github.com/readmeio/rdme/issues/852)) ([26c10e5](https://github.com/readmeio/rdme/commit/26c10e59415afbd32dc13f5438c8fd5a1747e22e))

## [8.6.5-next.3](https://github.com/readmeio/rdme/compare/v8.6.5-next.2...v8.6.5-next.3) (2023-08-01)

### Bug Fixes

- **security:** don't publish certain files to npm ([a83fe1c](https://github.com/readmeio/rdme/commit/a83fe1cb94765f0e333374b0e6799f28c3268167)), closes [/socket.dev/npm/package/rdme/files/8.6.5-next.2/bin/docker.js#T167-182](https://github.com//socket.dev/npm/package/rdme/files/8.6.5-next.2/bin/docker.js/issues/T167-182)

## [8.6.5-next.2](https://github.com/readmeio/rdme/compare/v8.6.5-next.1...v8.6.5-next.2) (2023-07-05)

### Bug Fixes

- **deps:** upgrading out of date deps ([#836](https://github.com/readmeio/rdme/issues/836)) ([8600554](https://github.com/readmeio/rdme/commit/86005541815b1810f2483f15a2bd579e14b82619))

## [8.6.5-next.1](https://github.com/readmeio/rdme/compare/v8.6.4...v8.6.5-next.1) (2023-06-14)

### Bug Fixes

- **npm:** revert shrinkwrap changes ([#824](https://github.com/readmeio/rdme/issues/824)) ([f96e6dc](https://github.com/readmeio/rdme/commit/f96e6dc33813e9a2db0474c1bac652cfca3c0e54))

## [8.6.4](https://github.com/readmeio/rdme/compare/v8.6.3...v8.6.4) (2023-06-05)

### Bug Fixes

- empty commit to trigger patch release ([71cf84b](https://github.com/readmeio/rdme/commit/71cf84be8fe0b12a61c3e273822009a16bdd17bd))
- **fetch:** encode parameters in source URL ([#817](https://github.com/readmeio/rdme/issues/817)) ([ff86384](https://github.com/readmeio/rdme/commit/ff86384c1ab2739c7401027c47b22d4541a2e52a))
- **fetch:** stricter source URL type-checking ([#818](https://github.com/readmeio/rdme/issues/818)) ([d082473](https://github.com/readmeio/rdme/commit/d0824735f3a130dbce0f26ca315e1f30754efaa7))

## [8.6.4-next.3](https://github.com/readmeio/rdme/compare/v8.6.4-next.2...v8.6.4-next.3) (2023-06-05)

### Bug Fixes

- **fetch:** stricter source URL type-checking ([#818](https://github.com/readmeio/rdme/issues/818)) ([d082473](https://github.com/readmeio/rdme/commit/d0824735f3a130dbce0f26ca315e1f30754efaa7))

## [8.6.4-next.2](https://github.com/readmeio/rdme/compare/v8.6.4-next.1...v8.6.4-next.2) (2023-06-02)

### Bug Fixes

- **fetch:** encode parameters in source URL ([#817](https://github.com/readmeio/rdme/issues/817)) ([ff86384](https://github.com/readmeio/rdme/commit/ff86384c1ab2739c7401027c47b22d4541a2e52a))

## [8.6.4-next.1](https://github.com/readmeio/rdme/compare/v8.6.3...v8.6.4-next.1) (2023-05-31)

### Bug Fixes

- empty commit to trigger patch release ([71cf84b](https://github.com/readmeio/rdme/commit/71cf84be8fe0b12a61c3e273822009a16bdd17bd))

## [8.6.3](https://github.com/readmeio/rdme/compare/v8.6.2...v8.6.3) (2023-05-01)

### Bug Fixes

- **openapi:** postman responses without a response now get one ([#812](https://github.com/readmeio/rdme/issues/812)) ([8fa90e1](https://github.com/readmeio/rdme/commit/8fa90e1a853b703c41d0d1ddf6eac164017c984e))

## [8.6.3-next.1](https://github.com/readmeio/rdme/compare/v8.6.2...v8.6.3-next.1) (2023-05-01)

### Bug Fixes

- **openapi:** postman responses without a response now get one ([#812](https://github.com/readmeio/rdme/issues/812)) ([8fa90e1](https://github.com/readmeio/rdme/commit/8fa90e1a853b703c41d0d1ddf6eac164017c984e))

## [8.6.2](https://github.com/readmeio/rdme/compare/v8.6.1...v8.6.2) (2023-04-19)

### Bug Fixes

- **deps:** bump `oas` (and others) ([#802](https://github.com/readmeio/rdme/issues/802)) ([4dbc5f4](https://github.com/readmeio/rdme/commit/4dbc5f4864b1213d6035dd57760598a2ab3e8c92))
- **npm:** generate provenance statements ([6834f75](https://github.com/readmeio/rdme/commit/6834f753bbbd5370d06768b0a3abffa79a7a02a5))
- **npm:** use shrinkwrap instead of lockfile ([#803](https://github.com/readmeio/rdme/issues/803)) ([4ec3fa7](https://github.com/readmeio/rdme/commit/4ec3fa7f425b0e5da27214255cd4e4c1a99f4e93))
- packages permission issue ([f0fb7dc](https://github.com/readmeio/rdme/commit/f0fb7dc633eb733256a98e6404cbae2a116c1b78))
- **semantic-release:** bump to v21 ([f53c1a4](https://github.com/readmeio/rdme/commit/f53c1a4852dfb234c2bd05a20302d25e9d896d39))

## [8.6.2-next.4](https://github.com/readmeio/rdme/compare/v8.6.2-next.3...v8.6.2-next.4) (2023-04-19)

### Bug Fixes

- **semantic-release:** bump to v21 ([f53c1a4](https://github.com/readmeio/rdme/commit/f53c1a4852dfb234c2bd05a20302d25e9d896d39))

## [8.6.2-next.3](https://github.com/readmeio/rdme/compare/v8.6.2-next.2...v8.6.2-next.3) (2023-04-19)

### Bug Fixes

- **npm:** generate provenance statements ([6834f75](https://github.com/readmeio/rdme/commit/6834f753bbbd5370d06768b0a3abffa79a7a02a5))
- packages permission issue ([f0fb7dc](https://github.com/readmeio/rdme/commit/f0fb7dc633eb733256a98e6404cbae2a116c1b78))

## [8.6.2-next.2](https://github.com/readmeio/rdme/compare/v8.6.2-next.1...v8.6.2-next.2) (2023-04-19)

### Bug Fixes

- **npm:** use shrinkwrap instead of lockfile ([#803](https://github.com/readmeio/rdme/issues/803)) ([4ec3fa7](https://github.com/readmeio/rdme/commit/4ec3fa7f425b0e5da27214255cd4e4c1a99f4e93))

## [8.6.2-next.1](https://github.com/readmeio/rdme/compare/v8.6.1...v8.6.2-next.1) (2023-04-19)

### Bug Fixes

- **deps:** bump `oas` (and others) ([#802](https://github.com/readmeio/rdme/issues/802)) ([4dbc5f4](https://github.com/readmeio/rdme/commit/4dbc5f4864b1213d6035dd57760598a2ab3e8c92))

## [8.6.1](https://github.com/readmeio/rdme/compare/v8.6.0...v8.6.1) (2023-04-05)

### Bug Fixes

- **docker:** safer argument parsing for GitHub Actions ([#788](https://github.com/readmeio/rdme/issues/788)) ([8328388](https://github.com/readmeio/rdme/commit/83283882f84054159652bc56af66f5436709d08f))

## [8.6.1-next.1](https://github.com/readmeio/rdme/compare/v8.6.0...v8.6.1-next.1) (2023-04-05)

### Bug Fixes

- **docker:** safer argument parsing for GitHub Actions ([#788](https://github.com/readmeio/rdme/issues/788)) ([8328388](https://github.com/readmeio/rdme/commit/83283882f84054159652bc56af66f5436709d08f))

# [8.6.0](https://github.com/readmeio/rdme/compare/v8.5.0...v8.6.0) (2023-03-29)

### Bug Fixes

- bad merge ([e15c574](https://github.com/readmeio/rdme/commit/e15c574d57b5b9a989b456f7dbc37ccecde6dcfd))
- bump node version in release workflow ([7f3158f](https://github.com/readmeio/rdme/commit/7f3158fce1ce724b50e521051621af904232dd3d))
- does this work? ([c81e432](https://github.com/readmeio/rdme/commit/c81e43255e7208b2c6851e1c5702714256e5ec66))
- memory leak in large file handling within openapi-parser ([#784](https://github.com/readmeio/rdme/issues/784)) ([1b1cc00](https://github.com/readmeio/rdme/commit/1b1cc0092db8201c90ab4e02be5b0adc343c9b15))
- next channel ([ce4e494](https://github.com/readmeio/rdme/commit/ce4e4943849f9f7d4ab27cd456cc9c82e551bac6))
- **openapi:** yaml strings would be improperly parsed as Date objects ([#779](https://github.com/readmeio/rdme/issues/779)) ([72e75cb](https://github.com/readmeio/rdme/commit/72e75cb4e2e41b67e5e20bee9a64e799ce9e268d))
- rebuild prior to npm publish ([29b9ec6](https://github.com/readmeio/rdme/commit/29b9ec6a38212882de22f9c3c4f35e5ce295f267))
- reformat github release header ([38c5625](https://github.com/readmeio/rdme/commit/38c5625bb2a22506953943a389f05ff70b39d659))
- reformat header again ([bd2e1a2](https://github.com/readmeio/rdme/commit/bd2e1a24122a2e40e0944eae638d02f205165fd9))
- remove some of the package scripts ([3eb52fd](https://github.com/readmeio/rdme/commit/3eb52fdc868b88edca6b22e2011728d1bcdd2e04))
- remove unnecessary config ([c22889c](https://github.com/readmeio/rdme/commit/c22889c543f0e866cb8fc7b015390a0b98fd8116))
- run tests but NOT release workflow on release commits ([24f885e](https://github.com/readmeio/rdme/commit/24f885e00cf966d32cca013ca59aea903f9c3807))
- temporarily disable release workflow ([a935268](https://github.com/readmeio/rdme/commit/a935268ff2e0203f08902e99ac4f46513e66f529))
- try rearranging steps like this ([cac0c1d](https://github.com/readmeio/rdme/commit/cac0c1df2b71d6e15b7c418628708d2490cc1986))
- try this approach to lifecycle events ([4e5ecff](https://github.com/readmeio/rdme/commit/4e5ecff0b2ebf7bf03d7e977fd2d0564bc255695))
- try this as an alternative to @semantic-release/github ([8c343a0](https://github.com/readmeio/rdme/commit/8c343a09bbfa62e2410705d480b91837ec2af854))
- try this to see if branch protections work ([f314c3f](https://github.com/readmeio/rdme/commit/f314c3fd406e6bde863a077e1b98fe3eb2acce8d))
- turns out these rules weren't redundant ([f9f82f1](https://github.com/readmeio/rdme/commit/f9f82f1b71a5182a9205ae807d92ae0ca2f6d25f))
- upgrading `oas-normalize` to move to our `postman-to-openapi` fork ([#776](https://github.com/readmeio/rdme/issues/776)) ([ee8ce0a](https://github.com/readmeio/rdme/commit/ee8ce0a8aa6bccb8273b4fa653dbe9a3b2fcbb20))

### Features

- add git + changelog plugins ([85e4bfd](https://github.com/readmeio/rdme/commit/85e4bfd982d1b9d9193ccf2c5441eb6aa016b725))
- container registry ([#777](https://github.com/readmeio/rdme/issues/777)) ([d193416](https://github.com/readmeio/rdme/commit/d193416351d8572d05d0691105f0628c7827e0eb)), closes [/github.com/readmeio/rdme/pull/777#discussion_r1145516673](https://github.com//github.com/readmeio/rdme/pull/777/issues/discussion_r1145516673) [/github.com/readmeio/rdme/pull/777#discussion_r1145528308](https://github.com//github.com/readmeio/rdme/pull/777/issues/discussion_r1145528308)
- docker (again) ([#763](https://github.com/readmeio/rdme/issues/763)) ([2144572](https://github.com/readmeio/rdme/commit/2144572f8e179de91483c42698f4b4172ffdd026)), closes [#746](https://github.com/readmeio/rdme/issues/746)
- empty commit to trigger release ([3e3c112](https://github.com/readmeio/rdme/commit/3e3c112e4075509857a807e5d740ad733182af1e))
- fix comment ([076cfbf](https://github.com/readmeio/rdme/commit/076cfbf22730d2dda9479dcf98695163426ae741))

### Performance Improvements

- **docker:** build executable ([#764](https://github.com/readmeio/rdme/issues/764)) ([af2dbce](https://github.com/readmeio/rdme/commit/af2dbcee6672a06baadc875aa95245d3c4036a2c))

### Reverts

- Revert "feat: drop duplicative tag" ([f9fe6c6](https://github.com/readmeio/rdme/commit/f9fe6c6cf92cb944ac284b4bed4077e9d63662cc))
- bring workflow name back ([c07495a](https://github.com/readmeio/rdme/commit/c07495afadb6b5b7761bbde4d5e2741335039c17))
- don't set header for changelog ([194489e](https://github.com/readmeio/rdme/commit/194489ee5382c0366606c7d62b45262783b91394))
- restore release workflow ([9f6bbc9](https://github.com/readmeio/rdme/commit/9f6bbc9ab794e9d1d4eb98f5991bde6462cb3d02))
- ugh here we go again ([0b1e429](https://github.com/readmeio/rdme/commit/0b1e42935011cb149fca89bc9ec096636628f6e8))

# [8.6.0-next.17](https://github.com/readmeio/rdme/compare/v8.6.0-next.16...v8.6.0-next.17) (2023-03-27)

### Bug Fixes

- memory leak in large file handling within openapi-parser ([#784](https://github.com/readmeio/rdme/issues/784)) ([1b1cc00](https://github.com/readmeio/rdme/commit/1b1cc0092db8201c90ab4e02be5b0adc343c9b15))

# [8.6.0-next.16](https://github.com/readmeio/rdme/compare/v8.6.0-next.15...v8.6.0-next.16) (2023-03-23)

### Features

- container registry ([#777](https://github.com/readmeio/rdme/issues/777)) ([d193416](https://github.com/readmeio/rdme/commit/d193416351d8572d05d0691105f0628c7827e0eb)), closes [/github.com/readmeio/rdme/pull/777#discussion_r1145516673](https://github.com//github.com/readmeio/rdme/pull/777/issues/discussion_r1145516673) [/github.com/readmeio/rdme/pull/777#discussion_r1145528308](https://github.com//github.com/readmeio/rdme/pull/777/issues/discussion_r1145528308)

# [8.6.0-next.15](https://github.com/readmeio/rdme/compare/v8.6.0-next.14...v8.6.0-next.15) (2023-03-21)

### Bug Fixes

- bump node version in release workflow ([7f3158f](https://github.com/readmeio/rdme/commit/7f3158fce1ce724b50e521051621af904232dd3d))

# [8.6.0-next.14](https://github.com/readmeio/rdme/compare/v8.6.0-next.13...v8.6.0-next.14) (2023-03-20)

### Bug Fixes

- **openapi:** yaml strings would be improperly parsed as Date objects ([#779](https://github.com/readmeio/rdme/issues/779)) ([72e75cb](https://github.com/readmeio/rdme/commit/72e75cb4e2e41b67e5e20bee9a64e799ce9e268d))

# [8.6.0-next.13](https://github.com/readmeio/rdme/compare/v8.6.0-next.12...v8.6.0-next.13) (2023-03-04)

### Performance Improvements

- **docker:** build executable ([#764](https://github.com/readmeio/rdme/issues/764)) ([af2dbce](https://github.com/readmeio/rdme/commit/af2dbcee6672a06baadc875aa95245d3c4036a2c))

# [8.6.0-next.12](https://github.com/readmeio/rdme/compare/v8.6.0-next.11...v8.6.0-next.12) (2023-03-03)

### Bug Fixes

- upgrading `oas-normalize` to move to our `postman-to-openapi` fork ([#776](https://github.com/readmeio/rdme/issues/776)) ([ee8ce0a](https://github.com/readmeio/rdme/commit/ee8ce0a8aa6bccb8273b4fa653dbe9a3b2fcbb20))

# [8.6.0-next.11](https://github.com/readmeio/rdme/compare/v8.6.0-next.10...v8.6.0-next.11) (2023-02-15)

### Bug Fixes

- try this to see if branch protections work ([f314c3f](https://github.com/readmeio/rdme/commit/f314c3fd406e6bde863a077e1b98fe3eb2acce8d))

# [8.6.0-next.10](https://github.com/readmeio/rdme/compare/v8.6.0-next.9...v8.6.0-next.10) (2023-02-15)

### Features

- docker (again) ([#763](https://github.com/readmeio/rdme/issues/763)) ([2144572](https://github.com/readmeio/rdme/commit/2144572f8e179de91483c42698f4b4172ffdd026)), closes [#746](https://github.com/readmeio/rdme/issues/746)

# [8.6.0-next.9](https://github.com/readmeio/rdme/compare/v8.6.0-next.8...v8.6.0-next.9) (2023-02-15)

### Bug Fixes

- bad merge ([e15c574](https://github.com/readmeio/rdme/commit/e15c574d57b5b9a989b456f7dbc37ccecde6dcfd))
- remove unnecessary config ([c22889c](https://github.com/readmeio/rdme/commit/c22889c543f0e866cb8fc7b015390a0b98fd8116))
- temporarily disable release workflow ([a935268](https://github.com/readmeio/rdme/commit/a935268ff2e0203f08902e99ac4f46513e66f529))

### Features

- empty commit to trigger release ([3e3c112](https://github.com/readmeio/rdme/commit/3e3c112e4075509857a807e5d740ad733182af1e))

### Reverts

- bring workflow name back ([c07495a](https://github.com/readmeio/rdme/commit/c07495afadb6b5b7761bbde4d5e2741335039c17))
- restore release workflow ([9f6bbc9](https://github.com/readmeio/rdme/commit/9f6bbc9ab794e9d1d4eb98f5991bde6462cb3d02))

# [8.6.0-next.8](https://github.com/readmeio/rdme/compare/v8.6.0-next.7...v8.6.0-next.8) (2023-02-13)

### Bug Fixes

- does this work? ([c81e432](https://github.com/readmeio/rdme/commit/c81e43255e7208b2c6851e1c5702714256e5ec66))

# [8.6.0-next.7](https://github.com/readmeio/rdme/compare/v8.6.0-next.6...v8.6.0-next.7) (2023-02-13)

### Bug Fixes

- try this approach to lifecycle events ([4e5ecff](https://github.com/readmeio/rdme/commit/4e5ecff0b2ebf7bf03d7e977fd2d0564bc255695))
- turns out these rules weren't redundant ([f9f82f1](https://github.com/readmeio/rdme/commit/f9f82f1b71a5182a9205ae807d92ae0ca2f6d25f))

### Reverts

- ugh here we go again ([0b1e429](https://github.com/readmeio/rdme/commit/0b1e42935011cb149fca89bc9ec096636628f6e8))

# [8.6.0-next.6](https://github.com/readmeio/rdme/compare/v8.6.0-next.5...v8.6.0-next.6) (2023-02-13)

### Bug Fixes

- run tests but NOT release workflow on release commits ([24f885e](https://github.com/readmeio/rdme/commit/24f885e00cf966d32cca013ca59aea903f9c3807))
- try this as an alternative to @semantic-release/github ([8c343a0](https://github.com/readmeio/rdme/commit/8c343a09bbfa62e2410705d480b91837ec2af854))

### Reverts

- Revert "chore: remove github release npm script" ([e77b67a](https://github.com/readmeio/rdme/commit/e77b67a0c03075e5a78de464ceb4873e1354579d))
- don't set header for changelog ([194489e](https://github.com/readmeio/rdme/commit/194489ee5382c0366606c7d62b45262783b91394))

## What's Changed

### Bug Fixes

- try rearranging steps like this ([cac0c1d](https://github.com/readmeio/rdme/commit/cac0c1df2b71d6e15b7c418628708d2490cc1986))

### Reverts

- Revert "feat: drop duplicative tag" ([f9fe6c6](https://github.com/readmeio/rdme/commit/f9fe6c6cf92cb944ac284b4bed4077e9d63662cc))

## What's Changed

### Bug Fixes

- reformat header again ([bd2e1a2](https://github.com/readmeio/rdme/commit/bd2e1a24122a2e40e0944eae638d02f205165fd9))

### Features

- drop duplicative tag ([4c34207](https://github.com/readmeio/rdme/commit/4c34207be6acf3b30b6f0b9e3b70722047f52403))

## What's Changed in 8.6.0-next.3

### Bug Fixes

- rebuild prior to npm publish ([29b9ec6](https://github.com/readmeio/rdme/commit/29b9ec6a38212882de22f9c3c4f35e5ce295f267))
- reformat github release header ([38c5625](https://github.com/readmeio/rdme/commit/38c5625bb2a22506953943a389f05ff70b39d659))

# [8.6.0-next.2](https://github.com/readmeio/rdme/compare/v8.6.0-next.1...v8.6.0-next.2) (2023-02-10)

### Features

- add git + changelog plugins ([85e4bfd](https://github.com/readmeio/rdme/commit/85e4bfd982d1b9d9193ccf2c5441eb6aa016b725))

## 8.5.0 (2023-02-01)

- docs: update outdated file names ([52a8219](https://github.com/readmeio/rdme/commit/52a8219))
- refactor(fetch): `readmeAPIFetch`, consolidate base URL (#742) ([452be3a](https://github.com/readmeio/rdme/commit/452be3a)), closes [#742](https://github.com/readmeio/rdme/issues/742)
- feat(docs): skip markdown files that lack attributes (#729) ([cb4129d](https://github.com/readmeio/rdme/commit/cb4129d)), closes [#729](https://github.com/readmeio/rdme/issues/729)
- feat(GHA): add req header containing file URL (#735) ([7574752](https://github.com/readmeio/rdme/commit/7574752)), closes [#735](https://github.com/readmeio/rdme/issues/735) [/github.com/readmeio/rdme/pull/735#discussion_r1092663989](https://github.com//github.com/readmeio/rdme/pull/735/issues/discussion_r1092663989) [/github.com/readmeio/rdme/pull/735#discussion_r1092643454](https://github.com//github.com/readmeio/rdme/pull/735/issues/discussion_r1092643454)
- ci: fix code coverage in github actions (#741) ([968c653](https://github.com/readmeio/rdme/commit/968c653)), closes [#741](https://github.com/readmeio/rdme/issues/741)
- ci: use var instead of secret (#733) ([579aaa0](https://github.com/readmeio/rdme/commit/579aaa0)), closes [#733](https://github.com/readmeio/rdme/issues/733)
- fix: better logging of API responses (#734) ([ec81720](https://github.com/readmeio/rdme/commit/ec81720)), closes [#734](https://github.com/readmeio/rdme/issues/734)
- fix: page deletion order in `docs:prune` (#737) ([848c63b](https://github.com/readmeio/rdme/commit/848c63b)), closes [#737](https://github.com/readmeio/rdme/issues/737)
- fix(docs): don't merge payloads for PUT requests (#740) ([e3c7f22](https://github.com/readmeio/rdme/commit/e3c7f22)), closes [#740](https://github.com/readmeio/rdme/issues/740)
- fix(login): better indicators to input project subdomain (#728) ([0318093](https://github.com/readmeio/rdme/commit/0318093)), closes [#728](https://github.com/readmeio/rdme/issues/728)
- chore: bump deps (#730) ([f4fbf52](https://github.com/readmeio/rdme/commit/f4fbf52)), closes [#730](https://github.com/readmeio/rdme/issues/730)
- chore(deps): bump (#739) ([d311af9](https://github.com/readmeio/rdme/commit/d311af9)), closes [#739](https://github.com/readmeio/rdme/issues/739)
- chore(deps): bump a bunch of deps (#727) ([b8090fd](https://github.com/readmeio/rdme/commit/b8090fd)), closes [#727](https://github.com/readmeio/rdme/issues/727)
- chore(deps): bump simple-git from 3.15.1 to 3.16.0 (#736) ([06da423](https://github.com/readmeio/rdme/commit/06da423)), closes [#736](https://github.com/readmeio/rdme/issues/736)

## 8.4.0 (2022-12-21)

- feat(api): surface `Warning` response headers (#721) ([a210754](https://github.com/readmeio/rdme/commit/a210754)), closes [#721](https://github.com/readmeio/rdme/issues/721)
- feat(openapi): add ability to override title (#718) ([0c7584f](https://github.com/readmeio/rdme/commit/0c7584f)), closes [#718](https://github.com/readmeio/rdme/issues/718)
- feat(openapi): exposing our spec conversion tooling to a new `:convert` command (#717) ([0482a1f](https://github.com/readmeio/rdme/commit/0482a1f)), closes [#717](https://github.com/readmeio/rdme/issues/717)
- docs: add docs on 1password plugin (#720) ([9dc36c1](https://github.com/readmeio/rdme/commit/9dc36c1)), closes [#720](https://github.com/readmeio/rdme/issues/720)
- docs: fixing an improperly styled callout in the `openapi:convert` docs ([a430c24](https://github.com/readmeio/rdme/commit/a430c24))
- chore: bump deps (#715) ([b5c64c8](https://github.com/readmeio/rdme/commit/b5c64c8)), closes [#715](https://github.com/readmeio/rdme/issues/715)
- chore(maintainers): add gh release script + docs ([d197242](https://github.com/readmeio/rdme/commit/d197242))
- fix: login issue when user doesn't pass in API key (#714) ([9561f7c](https://github.com/readmeio/rdme/commit/9561f7c)), closes [#714](https://github.com/readmeio/rdme/issues/714)

## <small>8.3.1 (2022-12-16)</small>

- fix(`docs:prune`): prune child docs (#713) ([2b81439](https://github.com/readmeio/rdme/commit/2b81439)), closes [#713](https://github.com/readmeio/rdme/issues/713)
- fix: broken badge, remove unnecessary `.svg` extension ([c90abb5](https://github.com/readmeio/rdme/commit/c90abb5)), closes [badges/shields#8671](https://github.com/badges/shields/issues/8671)

## <small>8.3.1-beta.0 (2022-12-16)</small>

- feat(login): opts (#712) ([dcd53ac](https://github.com/readmeio/rdme/commit/dcd53ac)), closes [#712](https://github.com/readmeio/rdme/issues/712)

## 8.3.0 (2022-12-09)

- feat: ability to pass in API key via env vars (#709) ([16216d1](https://github.com/readmeio/rdme/commit/16216d1)), closes [#709](https://github.com/readmeio/rdme/issues/709) [/github.com/readmeio/rdme/pull/709#discussion_r1044732645](https://github.com//github.com/readmeio/rdme/pull/709/issues/discussion_r1044732645) [/github.com/readmeio/rdme/pull/709#discussion_r1044737648](https://github.com//github.com/readmeio/rdme/pull/709/issues/discussion_r1044737648)
- feat: dropping our `position` system for ordering commands in `--help` (#707) ([75aaba2](https://github.com/readmeio/rdme/commit/75aaba2)), closes [#707](https://github.com/readmeio/rdme/issues/707)
- feat(openapi): introduction of a new `openapi:inspect` command (#698) ([daa5346](https://github.com/readmeio/rdme/commit/daa5346)), closes [#698](https://github.com/readmeio/rdme/issues/698) [#706](https://github.com/readmeio/rdme/issues/706)
- chore(deps-dev): bumping dev deps and resolving type -> interface conversions (#708) ([971316a](https://github.com/readmeio/rdme/commit/971316a)), closes [#708](https://github.com/readmeio/rdme/issues/708)

## <small>8.2.1 (2022-12-07)</small>

- fix(createGHA): git remote connection errors (#705) ([18f5468](https://github.com/readmeio/rdme/commit/18f5468)), closes [#705](https://github.com/readmeio/rdme/issues/705) [/github.com/readmeio/rdme/pull/705#discussion_r1042466669](https://github.com//github.com/readmeio/rdme/pull/705/issues/discussion_r1042466669)
- docs: better callout for `rdme login` usage (#699) ([82ae922](https://github.com/readmeio/rdme/commit/82ae922)), closes [#699](https://github.com/readmeio/rdme/issues/699)
- docs: fix outdated link, add OSS badge ([7eb5b29](https://github.com/readmeio/rdme/commit/7eb5b29))
- docs: fix owlbert img link ([f7a718b](https://github.com/readmeio/rdme/commit/f7a718b))
- test: cleaning up our jest config (#700) ([bea7231](https://github.com/readmeio/rdme/commit/bea7231)), closes [#700](https://github.com/readmeio/rdme/issues/700)
- ci: caching deps in ci (#696) ([baff9c0](https://github.com/readmeio/rdme/commit/baff9c0)), closes [#696](https://github.com/readmeio/rdme/issues/696)
- chore(deps): bump a bunch of deps (#695) ([77ec4c9](https://github.com/readmeio/rdme/commit/77ec4c9)), closes [#695](https://github.com/readmeio/rdme/issues/695)

## 8.3.0-beta.0 (2022-11-30)

- feat(`openapi:reduce`): pass opts (#684) ([5fc4cee](https://github.com/readmeio/rdme/commit/5fc4cee)), closes [#684](https://github.com/readmeio/rdme/issues/684)

## 8.2.0 (2022-11-29)

- feat: major version tags (#682) ([dc103c0](https://github.com/readmeio/rdme/commit/dc103c0)), closes [#682](https://github.com/readmeio/rdme/issues/682)
- feat: proxy support (#681) ([0e4644a](https://github.com/readmeio/rdme/commit/0e4644a)), closes [#681](https://github.com/readmeio/rdme/issues/681)
- docs: update version/category to reflect new location (#678) ([0166c1e](https://github.com/readmeio/rdme/commit/0166c1e)), closes [#678](https://github.com/readmeio/rdme/issues/678)
- fix: unreachable code and those not getting flagged by eslint (#677) ([c5dcf19](https://github.com/readmeio/rdme/commit/c5dcf19)), closes [#677](https://github.com/readmeio/rdme/issues/677)

## <small>8.1.1 (2022-11-17)</small>

- fix: don't prompt for version if only one exists (#675) ([0180883](https://github.com/readmeio/rdme/commit/0180883)), closes [#675](https://github.com/readmeio/rdme/issues/675)
- feat(open): `rdme open` should have a flag for opening the dash (#671) ([c2677f7](https://github.com/readmeio/rdme/commit/c2677f7)), closes [#671](https://github.com/readmeio/rdme/issues/671)
- docs: update maintainers guidance ([1aa7214](https://github.com/readmeio/rdme/commit/1aa7214))
- ci: remove retag-release workflow (#674) ([5ed84a0](https://github.com/readmeio/rdme/commit/5ed84a0)), closes [#674](https://github.com/readmeio/rdme/issues/674)

## 8.1.0 (2022-11-16)

- fix: package.json keywords declarations (#666) ([9d026cb](https://github.com/readmeio/rdme/commit/9d026cb)), closes [#666](https://github.com/readmeio/rdme/issues/666)
- fix: swap out `@npmcli/ci-detect` for `ci-info` (#667) ([6cc1f01](https://github.com/readmeio/rdme/commit/6cc1f01)), closes [#667](https://github.com/readmeio/rdme/issues/667)
- fix: upgrade oas-normalize to fix a postman conversion issue (#672) ([64c8f77](https://github.com/readmeio/rdme/commit/64c8f77)), closes [#672](https://github.com/readmeio/rdme/issues/672)
- fix(createGHA): remove non-github remote check (#665) ([480cdad](https://github.com/readmeio/rdme/commit/480cdad)), closes [#665](https://github.com/readmeio/rdme/issues/665)
- fix(openapi): spinner.stop() in validation step ([7712adc](https://github.com/readmeio/rdme/commit/7712adc))
- feat: adding support for uploading and validating Postman collections (#669) ([93f80c6](https://github.com/readmeio/rdme/commit/93f80c6)), closes [#669](https://github.com/readmeio/rdme/issues/669)
- feat: postman-related enhancements, output cleanup (#673) ([1097fb5](https://github.com/readmeio/rdme/commit/1097fb5)), closes [#673](https://github.com/readmeio/rdme/issues/673)
- ci: lint docs against latest version of alex ([e606aa0](https://github.com/readmeio/rdme/commit/e606aa0))
- ci: stop running tests in node 19 ([53109d3](https://github.com/readmeio/rdme/commit/53109d3))

## <small>8.0.4 (2022-11-03)</small>

- chore(deps): bump update-notifier-cjs ([879d0c8](https://github.com/readmeio/rdme/commit/879d0c8)), closes [#661](https://github.com/readmeio/rdme/issues/661)
- refactor(createGHA): drop hercule in favor of native solution (#660) ([e55b89e](https://github.com/readmeio/rdme/commit/e55b89e)), closes [#660](https://github.com/readmeio/rdme/issues/660)
- revert: uninstall keyv ([0a6c0df](https://github.com/readmeio/rdme/commit/0a6c0df))

## <small>8.0.3 (2022-11-02)</small>

- fix: keyv should be a regular dep :facepalm: ([4290d50](https://github.com/readmeio/rdme/commit/4290d50))

## <small>8.0.2 (2022-11-02)</small>

- fix: npm script awareness, TS fixes, test env refactors (#659) ([05c34da](https://github.com/readmeio/rdme/commit/05c34da)), closes [#659](https://github.com/readmeio/rdme/issues/659)

## <small>8.0.1 (2022-11-01)</small>

- fix(gha-onboarding): don't run git commands in CI (#657) ([a3955f2](https://github.com/readmeio/rdme/commit/a3955f2)), closes [#657](https://github.com/readmeio/rdme/issues/657)
- chore(deps-dev): bump @readme/oas-examples from 5.7.0 to 5.8.0 (#656) ([2902430](https://github.com/readmeio/rdme/commit/2902430)), closes [#656](https://github.com/readmeio/rdme/issues/656)
- chore(deps): bump @npmcli/ci-detect from 3.0.0 to 3.0.1 (#654) ([90a10c6](https://github.com/readmeio/rdme/commit/90a10c6)), closes [#654](https://github.com/readmeio/rdme/issues/654)
- chore(deps): bump a bunch of deps (#658) ([0007322](https://github.com/readmeio/rdme/commit/0007322)), closes [#658](https://github.com/readmeio/rdme/issues/658)
- docs: fix titles of example pages ([d2e05ad](https://github.com/readmeio/rdme/commit/d2e05ad))
- docs(versions): fix outdated language on --raw flag ([6712bc5](https://github.com/readmeio/rdme/commit/6712bc5))

## 8.0.0 (2022-10-31)

- docs: v8 docs (#637) ([757981e](https://github.com/readmeio/rdme/commit/757981e)), closes [#637](https://github.com/readmeio/rdme/issues/637)
- feat(docs:prune): `--confirm` flag to bypass prompt (#648) ([34aa184](https://github.com/readmeio/rdme/commit/34aa184)), closes [#648](https://github.com/readmeio/rdme/issues/648)

## 8.0.0-beta.9 (2022-10-28)

- feat(baseCommand): inform user which project they're making changes to (#643) ([1bb2448](https://github.com/readmeio/rdme/commit/1bb2448)), closes [#643](https://github.com/readmeio/rdme/issues/643)
- feat(breaking/docs): deprecate `docs:edit` (#646) ([0009d20](https://github.com/readmeio/rdme/commit/0009d20)), closes [#646](https://github.com/readmeio/rdme/issues/646)
- feat(docs): add `guides` alias (#647) ([d412a04](https://github.com/readmeio/rdme/commit/d412a04)), closes [#647](https://github.com/readmeio/rdme/issues/647)
- feat(docs): consolidate `single` commands (#642) ([7552501](https://github.com/readmeio/rdme/commit/7552501)), closes [#642](https://github.com/readmeio/rdme/issues/642)
- refactor(docs): move `--cleanup` option into `docs:prune` command (#644) ([4bc98c5](https://github.com/readmeio/rdme/commit/4bc98c5)), closes [#644](https://github.com/readmeio/rdme/issues/644)
- ci: run tests against node 19 (#641) ([6ca5d8c](https://github.com/readmeio/rdme/commit/6ca5d8c)), closes [#641](https://github.com/readmeio/rdme/issues/641)

## 8.0.0-beta.8 (2022-10-17)

- fix: surface all validation errors (#639) ([39b2c61](https://github.com/readmeio/rdme/commit/39b2c61)), closes [#639](https://github.com/readmeio/rdme/issues/639)

## 8.0.0-beta.7 (2022-10-14)

- feat: prompt for login any time a user omits API key (#636) ([542307b](https://github.com/readmeio/rdme/commit/542307b)), closes [#636](https://github.com/readmeio/rdme/issues/636)
- feat(breaking): drop version creation question from prompt flows (#635) ([6223ae5](https://github.com/readmeio/rdme/commit/6223ae5)), closes [#635](https://github.com/readmeio/rdme/issues/635)
- chore: remove some outdated TODOs ([31b5bae](https://github.com/readmeio/rdme/commit/31b5bae))
- chore(dependabot): add yours truly as a reviewer ([a6d3552](https://github.com/readmeio/rdme/commit/a6d3552))
- chore(deps-dev): bump @readme/eslint-config from 10.1.0 to 10.1.1 (#629) ([b2fbd69](https://github.com/readmeio/rdme/commit/b2fbd69)), closes [#629](https://github.com/readmeio/rdme/issues/629)
- chore(deps-dev): bump @readme/oas-examples from 5.6.0 to 5.7.0 (#621) ([4060a93](https://github.com/readmeio/rdme/commit/4060a93)), closes [#621](https://github.com/readmeio/rdme/issues/621)
- chore(deps-dev): bump @types/jest from 29.1.1 to 29.1.2 (#628) ([7987304](https://github.com/readmeio/rdme/commit/7987304)), closes [#628](https://github.com/readmeio/rdme/issues/628)
- chore(deps-dev): bump @types/prompts from 2.0.14 to 2.4.1 (#633) ([97760b0](https://github.com/readmeio/rdme/commit/97760b0)), closes [#633](https://github.com/readmeio/rdme/issues/633)
- chore(deps-dev): bump @types/validator from 13.7.6 to 13.7.7 (#627) ([2918c48](https://github.com/readmeio/rdme/commit/2918c48)), closes [#627](https://github.com/readmeio/rdme/issues/627)
- chore(deps-dev): bump eslint from 8.23.1 to 8.24.0 (#622) ([e664294](https://github.com/readmeio/rdme/commit/e664294)), closes [#622](https://github.com/readmeio/rdme/issues/622)
- chore(deps-dev): bump eslint from 8.24.0 to 8.25.0 (#631) ([169ae38](https://github.com/readmeio/rdme/commit/169ae38)), closes [#631](https://github.com/readmeio/rdme/issues/631)
- chore(deps-dev): bump type-fest from 2.19.0 to 3.0.0 (#624) ([c02b6dd](https://github.com/readmeio/rdme/commit/c02b6dd)), closes [#624](https://github.com/readmeio/rdme/issues/624)
- chore(deps-dev): bump type-fest from 3.0.0 to 3.1.0 (#630) ([85628a1](https://github.com/readmeio/rdme/commit/85628a1)), closes [#630](https://github.com/readmeio/rdme/issues/630)
- chore(deps-dev): bump typescript from 4.8.3 to 4.8.4 (#625) ([39da5ce](https://github.com/readmeio/rdme/commit/39da5ce)), closes [#625](https://github.com/readmeio/rdme/issues/625)
- chore(deps): bump @actions/core from 1.9.1 to 1.10.0 (#623) ([93a021d](https://github.com/readmeio/rdme/commit/93a021d)), closes [#623](https://github.com/readmeio/rdme/issues/623)
- chore(deps): bump @npmcli/ci-detect from 2.0.0 to 3.0.0 (#634) ([b4935c0](https://github.com/readmeio/rdme/commit/b4935c0)), closes [#634](https://github.com/readmeio/rdme/issues/634)
- chore(deps): bump semver from 7.3.7 to 7.3.8 (#632) ([3b8e975](https://github.com/readmeio/rdme/commit/3b8e975)), closes [#632](https://github.com/readmeio/rdme/issues/632)
- chore(deps): bump simple-git from 3.14.0 to 3.14.1 (#626) ([123319e](https://github.com/readmeio/rdme/commit/123319e)), closes [#626](https://github.com/readmeio/rdme/issues/626)
- chore(testbed): jest 29, flakiness fixes (#610) ([8d0af81](https://github.com/readmeio/rdme/commit/8d0af81)), closes [#610](https://github.com/readmeio/rdme/issues/610)
- docs: create MAINTAINERS.md (#618) ([37ae20d](https://github.com/readmeio/rdme/commit/37ae20d)), closes [#618](https://github.com/readmeio/rdme/issues/618)

## 8.0.0-beta.6 (2022-09-30)

- chore: update version scripts ([e76f69b](https://github.com/readmeio/rdme/commit/e76f69b))
- fix(bin): another `create` attempt (#620) ([90c71ad](https://github.com/readmeio/rdme/commit/90c71ad)), closes [#620](https://github.com/readmeio/rdme/issues/620)

## 8.0.0-beta.5 (2022-09-28)

- feat(breaking/login): remove `2fa` flag in favor of better prompts (#619) ([29109ec](https://github.com/readmeio/rdme/commit/29109ec)), closes [#619](https://github.com/readmeio/rdme/issues/619)

## 8.0.0-beta.4 (2022-09-23)

- chore: bump scripts ([a4998f5](https://github.com/readmeio/rdme/commit/a4998f5))
- chore: prompt copy, openapi opts cleanup ([70b7f4d](https://github.com/readmeio/rdme/commit/70b7f4d))
- feat(openapi): add `--dryRun` option (#612) ([8cb48e8](https://github.com/readmeio/rdme/commit/8cb48e8)), closes [#612](https://github.com/readmeio/rdme/issues/612)
- test: minor test flakiness (#611) ([2880fa3](https://github.com/readmeio/rdme/commit/2880fa3)), closes [#611](https://github.com/readmeio/rdme/issues/611)
- fix(docs): use correct `_id` param (#616) ([7175537](https://github.com/readmeio/rdme/commit/7175537)), closes [#616](https://github.com/readmeio/rdme/issues/616)
- refactor(docs): internal command signatures (#615) ([c071bc1](https://github.com/readmeio/rdme/commit/c071bc1)), closes [#615](https://github.com/readmeio/rdme/issues/615)

## 8.0.0-beta.3 (2022-09-16)

- docs: add description of `--useSpecVersion` ([df8e224](https://github.com/readmeio/rdme/commit/df8e224))
- docs: add v8 callout ([e8d7740](https://github.com/readmeio/rdme/commit/e8d7740))
- docs: fix `npx` usage ([3c9f4bf](https://github.com/readmeio/rdme/commit/3c9f4bf))
- docs(markdown sync): typos, grammar, clarifications ([e611d14](https://github.com/readmeio/rdme/commit/e611d14))
- feat: `npm init` alias (#597) ([c8d0b02](https://github.com/readmeio/rdme/commit/c8d0b02)), closes [#597](https://github.com/readmeio/rdme/issues/597)
- feat: add prettier formatting check for markdown (#561) ([7db2e59](https://github.com/readmeio/rdme/commit/7db2e59)), closes [#561](https://github.com/readmeio/rdme/issues/561)
- feat: creation of new `openapi:reduce` command to reduce large OpenAPI definitions (#572) ([074c13e](https://github.com/readmeio/rdme/commit/074c13e)), closes [#572](https://github.com/readmeio/rdme/issues/572)
- feat: experiment with a decorator to hide commands from the help screen (#574) ([486a8b0](https://github.com/readmeio/rdme/commit/486a8b0)), closes [#574](https://github.com/readmeio/rdme/issues/574)
- feat: migrate `validate` to `openapi:validate` (#598) ([7bd081a](https://github.com/readmeio/rdme/commit/7bd081a)), closes [#598](https://github.com/readmeio/rdme/issues/598)
- feat: minor refactor of how we debug and log out data in commands (#563) ([763642f](https://github.com/readmeio/rdme/commit/763642f)), closes [#563](https://github.com/readmeio/rdme/issues/563)
- feat: typescript rewrite (#560) ([5ed97cc](https://github.com/readmeio/rdme/commit/5ed97cc)), closes [#560](https://github.com/readmeio/rdme/issues/560) [/github.com/facebook/jest/issues/8114#issuecomment-475068766](https://github.com//github.com/facebook/jest/issues/8114/issues/issuecomment-475068766)
- feat: upgrading oas-normalize to pull in its new TS typings (#564) ([44f96db](https://github.com/readmeio/rdme/commit/44f96db)), closes [#564](https://github.com/readmeio/rdme/issues/564)
- feat(breaking/version): raw versions only, usage cleanup (#603) ([b729091](https://github.com/readmeio/rdme/commit/b729091)), closes [#603](https://github.com/readmeio/rdme/issues/603)
- feat(docs): Add id to success message response for `docs` and `docs:single` (#583) ([a9d7099](https://github.com/readmeio/rdme/commit/a9d7099)), closes [#583](https://github.com/readmeio/rdme/issues/583)
- feat(docs): adds flag to delete docs from ReadMe if they're no longer in local folder (#581) ([939bce6](https://github.com/readmeio/rdme/commit/939bce6)), closes [#581](https://github.com/readmeio/rdme/issues/581)
- feat(GHA): workflow file creation onboarding (#577) ([9ee808e](https://github.com/readmeio/rdme/commit/9ee808e)), closes [#577](https://github.com/readmeio/rdme/issues/577) [/github.com/readmeio/rdme/pull/577#discussion_r961376601](https://github.com//github.com/readmeio/rdme/pull/577/issues/discussion_r961376601) [/github.com/readmeio/rdme/pull/577#discussion_r961377510](https://github.com//github.com/readmeio/rdme/pull/577/issues/discussion_r961377510) [/github.com/readmeio/rdme/pull/577#discussion_r961387961](https://github.com//github.com/readmeio/rdme/pull/577/issues/discussion_r961387961) [/github.com/readmeio/rdme/pull/577#discussion_r961393768](https://github.com//github.com/readmeio/rdme/pull/577/issues/discussion_r961393768)
- feat(logger): add GHA-aware notices/warnings (#557) ([3fc41e6](https://github.com/readmeio/rdme/commit/3fc41e6)), closes [#557](https://github.com/readmeio/rdme/issues/557)
- feat(openapi): add `--create` flag (#575) ([ff3a8b3](https://github.com/readmeio/rdme/commit/ff3a8b3)), closes [#575](https://github.com/readmeio/rdme/issues/575)
- feat(openapi): Add `updateSingleSpec` option to automatically update an only available spec file wit ([ff766a6](https://github.com/readmeio/rdme/commit/ff766a6)), closes [#579](https://github.com/readmeio/rdme/issues/579)
- feat(openapi): auto-detect API definitions (#567) ([0e7759a](https://github.com/readmeio/rdme/commit/0e7759a)), closes [#567](https://github.com/readmeio/rdme/issues/567)
- feat(openapi): raw command output option (#613) ([94b307a](https://github.com/readmeio/rdme/commit/94b307a)), closes [#613](https://github.com/readmeio/rdme/issues/613)
- feat(openapi): version handling improvements (#559) ([80e6024](https://github.com/readmeio/rdme/commit/80e6024)), closes [#559](https://github.com/readmeio/rdme/issues/559)
- build: 8.0.0-beta.1 release ([239665e](https://github.com/readmeio/rdme/commit/239665e))
- build: 8.0.0-beta.2 release ([95b9fd7](https://github.com/readmeio/rdme/commit/95b9fd7))
- refactor: consolidate auth checks (#562) ([fba45ad](https://github.com/readmeio/rdme/commit/fba45ad)), closes [#562](https://github.com/readmeio/rdme/issues/562)
- refactor: migrate from `enquirer` to `prompts` (#570) ([8714967](https://github.com/readmeio/rdme/commit/8714967)), closes [#570](https://github.com/readmeio/rdme/issues/570)
- refactor(openapi): DRY and reorg (#556) ([9ec4ad6](https://github.com/readmeio/rdme/commit/9ec4ad6)), closes [#556](https://github.com/readmeio/rdme/issues/556)
- refactor(prompts): consolidate file path checks (#600) ([532c2ff](https://github.com/readmeio/rdme/commit/532c2ff)), closes [#600](https://github.com/readmeio/rdme/issues/600)
- chore: add JSDoc for versionSelect lib function ([922857f](https://github.com/readmeio/rdme/commit/922857f))
- chore: minor code comment ([cc56430](https://github.com/readmeio/rdme/commit/cc56430))
- chore: switch positions of `oas` and `open` ([c1883e5](https://github.com/readmeio/rdme/commit/c1883e5))
- chore(deps-dev): bring in types for `@npmcli/ci-detect` (#569) ([19c4ad0](https://github.com/readmeio/rdme/commit/19c4ad0)), closes [#569](https://github.com/readmeio/rdme/issues/569)
- chore(deps-dev): bump @readme/oas-examples from 5.4.0 to 5.5.0 (#555) ([81d4f03](https://github.com/readmeio/rdme/commit/81d4f03)), closes [#555](https://github.com/readmeio/rdme/issues/555)
- chore(deps-dev): bump @readme/oas-examples from 5.5.0 to 5.6.0 (#605) ([f608af7](https://github.com/readmeio/rdme/commit/f608af7)), closes [#605](https://github.com/readmeio/rdme/issues/605)
- chore(deps-dev): bump jest from 28.1.2 to 28.1.3 (#552) ([52de108](https://github.com/readmeio/rdme/commit/52de108)), closes [#552](https://github.com/readmeio/rdme/issues/552)
- chore(deps-dev): bump jest-extended from 3.0.2 to 3.1.0 (#593) ([625a9d8](https://github.com/readmeio/rdme/commit/625a9d8)), closes [#593](https://github.com/readmeio/rdme/issues/593)
- chore(deps-dev): bump nock from 13.2.8 to 13.2.9 (#554) ([f86b524](https://github.com/readmeio/rdme/commit/f86b524)), closes [#554](https://github.com/readmeio/rdme/issues/554)
- chore(deps-dev): upgrade eslint + friends ([cf02b5c](https://github.com/readmeio/rdme/commit/cf02b5c))
- chore(deps): bump @actions/core from 1.9.0 to 1.9.1 (#571) ([0057dab](https://github.com/readmeio/rdme/commit/0057dab)), closes [#571](https://github.com/readmeio/rdme/issues/571)
- chore(deps): bumping out of date deps (#596) ([8516206](https://github.com/readmeio/rdme/commit/8516206)), closes [#596](https://github.com/readmeio/rdme/issues/596)
- chore(deps): updating a bunch of deps ([b1e756a](https://github.com/readmeio/rdme/commit/b1e756a))
- chore(deps/security): update-notifier, alex (#604) ([9d3d525](https://github.com/readmeio/rdme/commit/9d3d525)), closes [#604](https://github.com/readmeio/rdme/issues/604)
- chore(openapi): cleaning up some old logic for token opt ([a1d6b4f](https://github.com/readmeio/rdme/commit/a1d6b4f))
- chore(prompt): various enhancements and refactors (#576) ([0b2750d](https://github.com/readmeio/rdme/commit/0b2750d)), closes [#576](https://github.com/readmeio/rdme/issues/576)
- fix: log typo (#580) ([2007017](https://github.com/readmeio/rdme/commit/2007017)), closes [#580](https://github.com/readmeio/rdme/issues/580)
- fix: quieter log outputs when installing GHA (#566) ([6430ff2](https://github.com/readmeio/rdme/commit/6430ff2)), closes [#566](https://github.com/readmeio/rdme/issues/566)
- fix: typo in command arg description ([7d469fe](https://github.com/readmeio/rdme/commit/7d469fe))
- fix(docs): don't use beta tag (#599) ([12d709b](https://github.com/readmeio/rdme/commit/12d709b)), closes [#599](https://github.com/readmeio/rdme/issues/599)
- fix(openapi): stricter tests, `create` flag edge case (#585) ([05e8d78](https://github.com/readmeio/rdme/commit/05e8d78)), closes [#585](https://github.com/readmeio/rdme/issues/585)
- test: fix snapshot ([717616e](https://github.com/readmeio/rdme/commit/717616e))
- test: stricter test assertions ([5be730c](https://github.com/readmeio/rdme/commit/5be730c))
- test(openapi): fix a few incorrect mocks (#584) ([5a368ab](https://github.com/readmeio/rdme/commit/5a368ab)), closes [#584](https://github.com/readmeio/rdme/issues/584)
- ci: optimize test runs and add docs syncing dry run (#565) ([e75e36e](https://github.com/readmeio/rdme/commit/e75e36e)), closes [#565](https://github.com/readmeio/rdme/issues/565)
- Update .npmignore ([243c8b0](https://github.com/readmeio/rdme/commit/243c8b0))
- revert: keep `getNodeVersion` as JS ([d58df63](https://github.com/readmeio/rdme/commit/d58df63))

## 8.0.0-beta.2 (2022-09-14)

- refactor: consolidate auth checks (#562) ([fba45ad](https://github.com/readmeio/rdme/commit/fba45ad)), closes [#562](https://github.com/readmeio/rdme/issues/562)
- refactor: migrate from `enquirer` to `prompts` (#570) ([8714967](https://github.com/readmeio/rdme/commit/8714967)), closes [#570](https://github.com/readmeio/rdme/issues/570)
- refactor(openapi): DRY and reorg (#556) ([9ec4ad6](https://github.com/readmeio/rdme/commit/9ec4ad6)), closes [#556](https://github.com/readmeio/rdme/issues/556)
- refactor(prompts): consolidate file path checks (#600) ([532c2ff](https://github.com/readmeio/rdme/commit/532c2ff)), closes [#600](https://github.com/readmeio/rdme/issues/600)
- chore: add JSDoc for versionSelect lib function ([922857f](https://github.com/readmeio/rdme/commit/922857f))
- chore: minor code comment ([cc56430](https://github.com/readmeio/rdme/commit/cc56430))
- chore: switch positions of `oas` and `open` ([c1883e5](https://github.com/readmeio/rdme/commit/c1883e5))
- chore(deps-dev): bring in types for `@npmcli/ci-detect` (#569) ([19c4ad0](https://github.com/readmeio/rdme/commit/19c4ad0)), closes [#569](https://github.com/readmeio/rdme/issues/569)
- chore(deps-dev): bump @readme/oas-examples from 5.4.0 to 5.5.0 (#555) ([81d4f03](https://github.com/readmeio/rdme/commit/81d4f03)), closes [#555](https://github.com/readmeio/rdme/issues/555)
- chore(deps-dev): bump @readme/oas-examples from 5.5.0 to 5.6.0 (#605) ([f608af7](https://github.com/readmeio/rdme/commit/f608af7)), closes [#605](https://github.com/readmeio/rdme/issues/605)
- chore(deps-dev): bump jest from 28.1.2 to 28.1.3 (#552) ([52de108](https://github.com/readmeio/rdme/commit/52de108)), closes [#552](https://github.com/readmeio/rdme/issues/552)
- chore(deps-dev): bump jest-extended from 3.0.2 to 3.1.0 (#593) ([625a9d8](https://github.com/readmeio/rdme/commit/625a9d8)), closes [#593](https://github.com/readmeio/rdme/issues/593)
- chore(deps-dev): bump nock from 13.2.8 to 13.2.9 (#554) ([f86b524](https://github.com/readmeio/rdme/commit/f86b524)), closes [#554](https://github.com/readmeio/rdme/issues/554)
- chore(deps-dev): upgrade eslint + friends ([cf02b5c](https://github.com/readmeio/rdme/commit/cf02b5c))
- chore(deps): bump @actions/core from 1.9.0 to 1.9.1 (#571) ([0057dab](https://github.com/readmeio/rdme/commit/0057dab)), closes [#571](https://github.com/readmeio/rdme/issues/571)
- chore(deps): bumping out of date deps (#596) ([8516206](https://github.com/readmeio/rdme/commit/8516206)), closes [#596](https://github.com/readmeio/rdme/issues/596)
- chore(deps): updating a bunch of deps ([b1e756a](https://github.com/readmeio/rdme/commit/b1e756a))
- chore(deps/security): update-notifier, alex (#604) ([9d3d525](https://github.com/readmeio/rdme/commit/9d3d525)), closes [#604](https://github.com/readmeio/rdme/issues/604)
- chore(openapi): cleaning up some old logic for token opt ([a1d6b4f](https://github.com/readmeio/rdme/commit/a1d6b4f))
- chore(prompt): various enhancements and refactors (#576) ([0b2750d](https://github.com/readmeio/rdme/commit/0b2750d)), closes [#576](https://github.com/readmeio/rdme/issues/576)
- feat: `npm init` alias (#597) ([c8d0b02](https://github.com/readmeio/rdme/commit/c8d0b02)), closes [#597](https://github.com/readmeio/rdme/issues/597)
- feat: add prettier formatting check for markdown (#561) ([7db2e59](https://github.com/readmeio/rdme/commit/7db2e59)), closes [#561](https://github.com/readmeio/rdme/issues/561)
- feat: creation of new `openapi:reduce` command to reduce large OpenAPI definitions (#572) ([074c13e](https://github.com/readmeio/rdme/commit/074c13e)), closes [#572](https://github.com/readmeio/rdme/issues/572)
- feat: experiment with a decorator to hide commands from the help screen (#574) ([486a8b0](https://github.com/readmeio/rdme/commit/486a8b0)), closes [#574](https://github.com/readmeio/rdme/issues/574)
- feat: migrate `validate` to `openapi:validate` (#598) ([7bd081a](https://github.com/readmeio/rdme/commit/7bd081a)), closes [#598](https://github.com/readmeio/rdme/issues/598)
- feat: minor refactor of how we debug and log out data in commands (#563) ([763642f](https://github.com/readmeio/rdme/commit/763642f)), closes [#563](https://github.com/readmeio/rdme/issues/563)
- feat: typescript rewrite (#560) ([5ed97cc](https://github.com/readmeio/rdme/commit/5ed97cc)), closes [#560](https://github.com/readmeio/rdme/issues/560) [/github.com/facebook/jest/issues/8114#issuecomment-475068766](https://github.com//github.com/facebook/jest/issues/8114/issues/issuecomment-475068766)
- feat: upgrading oas-normalize to pull in its new TS typings (#564) ([44f96db](https://github.com/readmeio/rdme/commit/44f96db)), closes [#564](https://github.com/readmeio/rdme/issues/564)
- feat(breaking/version): raw versions only, usage cleanup (#603) ([b729091](https://github.com/readmeio/rdme/commit/b729091)), closes [#603](https://github.com/readmeio/rdme/issues/603)
- feat(docs): Add id to success message response for `docs` and `docs:single` (#583) ([a9d7099](https://github.com/readmeio/rdme/commit/a9d7099)), closes [#583](https://github.com/readmeio/rdme/issues/583)
- feat(docs): adds flag to delete docs from ReadMe if they're no longer in local folder (#581) ([939bce6](https://github.com/readmeio/rdme/commit/939bce6)), closes [#581](https://github.com/readmeio/rdme/issues/581)
- feat(GHA): workflow file creation onboarding (#577) ([9ee808e](https://github.com/readmeio/rdme/commit/9ee808e)), closes [#577](https://github.com/readmeio/rdme/issues/577) [/github.com/readmeio/rdme/pull/577#discussion_r961376601](https://github.com//github.com/readmeio/rdme/pull/577/issues/discussion_r961376601) [/github.com/readmeio/rdme/pull/577#discussion_r961377510](https://github.com//github.com/readmeio/rdme/pull/577/issues/discussion_r961377510) [/github.com/readmeio/rdme/pull/577#discussion_r961387961](https://github.com//github.com/readmeio/rdme/pull/577/issues/discussion_r961387961) [/github.com/readmeio/rdme/pull/577#discussion_r961393768](https://github.com//github.com/readmeio/rdme/pull/577/issues/discussion_r961393768)
- feat(logger): add GHA-aware notices/warnings (#557) ([3fc41e6](https://github.com/readmeio/rdme/commit/3fc41e6)), closes [#557](https://github.com/readmeio/rdme/issues/557)
- feat(openapi): add `--create` flag (#575) ([ff3a8b3](https://github.com/readmeio/rdme/commit/ff3a8b3)), closes [#575](https://github.com/readmeio/rdme/issues/575)
- feat(openapi): Add `updateSingleSpec` option to automatically update an only available spec file wit ([ff766a6](https://github.com/readmeio/rdme/commit/ff766a6)), closes [#579](https://github.com/readmeio/rdme/issues/579)
- feat(openapi): auto-detect API definitions (#567) ([0e7759a](https://github.com/readmeio/rdme/commit/0e7759a)), closes [#567](https://github.com/readmeio/rdme/issues/567)
- feat(openapi): version handling improvements (#559) ([80e6024](https://github.com/readmeio/rdme/commit/80e6024)), closes [#559](https://github.com/readmeio/rdme/issues/559)
- fix: log typo (#580) ([2007017](https://github.com/readmeio/rdme/commit/2007017)), closes [#580](https://github.com/readmeio/rdme/issues/580)
- fix: quieter log outputs when installing GHA (#566) ([6430ff2](https://github.com/readmeio/rdme/commit/6430ff2)), closes [#566](https://github.com/readmeio/rdme/issues/566)
- fix: typo in command arg description ([7d469fe](https://github.com/readmeio/rdme/commit/7d469fe))
- fix(docs): don't use beta tag (#599) ([12d709b](https://github.com/readmeio/rdme/commit/12d709b)), closes [#599](https://github.com/readmeio/rdme/issues/599)
- fix(openapi): stricter tests, `create` flag edge case (#585) ([05e8d78](https://github.com/readmeio/rdme/commit/05e8d78)), closes [#585](https://github.com/readmeio/rdme/issues/585)
- build: 8.0.0-beta.1 release ([239665e](https://github.com/readmeio/rdme/commit/239665e))
- test: fix snapshot ([717616e](https://github.com/readmeio/rdme/commit/717616e))
- test: stricter test assertions ([5be730c](https://github.com/readmeio/rdme/commit/5be730c))
- test(openapi): fix a few incorrect mocks (#584) ([5a368ab](https://github.com/readmeio/rdme/commit/5a368ab)), closes [#584](https://github.com/readmeio/rdme/issues/584)
- docs: add description of `--useSpecVersion` ([df8e224](https://github.com/readmeio/rdme/commit/df8e224))
- docs: fix `npx` usage ([3c9f4bf](https://github.com/readmeio/rdme/commit/3c9f4bf))
- docs(markdown sync): typos, grammar, clarifications ([e611d14](https://github.com/readmeio/rdme/commit/e611d14))
- ci: optimize test runs and add docs syncing dry run (#565) ([e75e36e](https://github.com/readmeio/rdme/commit/e75e36e)), closes [#565](https://github.com/readmeio/rdme/issues/565)
- Update .npmignore ([243c8b0](https://github.com/readmeio/rdme/commit/243c8b0))
- revert: keep `getNodeVersion` as JS ([d58df63](https://github.com/readmeio/rdme/commit/d58df63))

## 8.0.0-beta.1 (2022-09-06)

- feat: add prettier formatting check for markdown (#561) ([7db2e59](https://github.com/readmeio/rdme/commit/7db2e59)), closes [#561](https://github.com/readmeio/rdme/issues/561)
- feat: creation of new `openapi:reduce` command to reduce large OpenAPI definitions (#572) ([074c13e](https://github.com/readmeio/rdme/commit/074c13e)), closes [#572](https://github.com/readmeio/rdme/issues/572)
- feat: experiment with a decorator to hide commands from the help screen (#574) ([486a8b0](https://github.com/readmeio/rdme/commit/486a8b0)), closes [#574](https://github.com/readmeio/rdme/issues/574)
- feat: minor refactor of how we debug and log out data in commands (#563) ([763642f](https://github.com/readmeio/rdme/commit/763642f)), closes [#563](https://github.com/readmeio/rdme/issues/563)
- feat: typescript rewrite (#560) ([5ed97cc](https://github.com/readmeio/rdme/commit/5ed97cc)), closes [#560](https://github.com/readmeio/rdme/issues/560) [/github.com/facebook/jest/issues/8114#issuecomment-475068766](https://github.com//github.com/facebook/jest/issues/8114/issues/issuecomment-475068766)
- feat: upgrading oas-normalize to pull in its new TS typings (#564) ([44f96db](https://github.com/readmeio/rdme/commit/44f96db)), closes [#564](https://github.com/readmeio/rdme/issues/564)
- feat(docs): Add id to success message response for `docs` and `docs:single` (#583) ([a9d7099](https://github.com/readmeio/rdme/commit/a9d7099)), closes [#583](https://github.com/readmeio/rdme/issues/583)
- feat(GHA): workflow file creation onboarding (#577) ([9ee808e](https://github.com/readmeio/rdme/commit/9ee808e)), closes [#577](https://github.com/readmeio/rdme/issues/577) [/github.com/readmeio/rdme/pull/577#discussion_r961376601](https://github.com//github.com/readmeio/rdme/pull/577/issues/discussion_r961376601) [/github.com/readmeio/rdme/pull/577#discussion_r961377510](https://github.com//github.com/readmeio/rdme/pull/577/issues/discussion_r961377510) [/github.com/readmeio/rdme/pull/577#discussion_r961387961](https://github.com//github.com/readmeio/rdme/pull/577/issues/discussion_r961387961) [/github.com/readmeio/rdme/pull/577#discussion_r961393768](https://github.com//github.com/readmeio/rdme/pull/577/issues/discussion_r961393768)
- feat(logger): add GHA-aware notices/warnings (#557) ([3fc41e6](https://github.com/readmeio/rdme/commit/3fc41e6)), closes [#557](https://github.com/readmeio/rdme/issues/557)
- feat(openapi): add `--create` flag (#575) ([ff3a8b3](https://github.com/readmeio/rdme/commit/ff3a8b3)), closes [#575](https://github.com/readmeio/rdme/issues/575)
- feat(openapi): Add `updateSingleSpec` option to automatically update an only available spec file wit ([ff766a6](https://github.com/readmeio/rdme/commit/ff766a6)), closes [#579](https://github.com/readmeio/rdme/issues/579)
- feat(openapi): auto-detect API definitions (#567) ([0e7759a](https://github.com/readmeio/rdme/commit/0e7759a)), closes [#567](https://github.com/readmeio/rdme/issues/567)
- feat(openapi): version handling improvements (#559) ([80e6024](https://github.com/readmeio/rdme/commit/80e6024)), closes [#559](https://github.com/readmeio/rdme/issues/559)
- chore: add JSDoc for versionSelect lib function ([922857f](https://github.com/readmeio/rdme/commit/922857f))
- chore: minor code comment ([cc56430](https://github.com/readmeio/rdme/commit/cc56430))
- chore: switch positions of `oas` and `open` ([c1883e5](https://github.com/readmeio/rdme/commit/c1883e5))
- chore(deps-dev): bring in types for `@npmcli/ci-detect` (#569) ([19c4ad0](https://github.com/readmeio/rdme/commit/19c4ad0)), closes [#569](https://github.com/readmeio/rdme/issues/569)
- chore(deps-dev): bump @readme/oas-examples from 5.4.0 to 5.5.0 (#555) ([81d4f03](https://github.com/readmeio/rdme/commit/81d4f03)), closes [#555](https://github.com/readmeio/rdme/issues/555)
- chore(deps-dev): bump jest from 28.1.2 to 28.1.3 (#552) ([52de108](https://github.com/readmeio/rdme/commit/52de108)), closes [#552](https://github.com/readmeio/rdme/issues/552)
- chore(deps-dev): bump jest-extended from 3.0.2 to 3.1.0 (#593) ([625a9d8](https://github.com/readmeio/rdme/commit/625a9d8)), closes [#593](https://github.com/readmeio/rdme/issues/593)
- chore(deps-dev): bump nock from 13.2.8 to 13.2.9 (#554) ([f86b524](https://github.com/readmeio/rdme/commit/f86b524)), closes [#554](https://github.com/readmeio/rdme/issues/554)
- chore(deps-dev): upgrade eslint + friends ([cf02b5c](https://github.com/readmeio/rdme/commit/cf02b5c))
- chore(deps): bump @actions/core from 1.9.0 to 1.9.1 (#571) ([0057dab](https://github.com/readmeio/rdme/commit/0057dab)), closes [#571](https://github.com/readmeio/rdme/issues/571)
- chore(deps): bumping out of date deps (#596) ([8516206](https://github.com/readmeio/rdme/commit/8516206)), closes [#596](https://github.com/readmeio/rdme/issues/596)
- chore(openapi): cleaning up some old logic for token opt ([a1d6b4f](https://github.com/readmeio/rdme/commit/a1d6b4f))
- chore(prompt): various enhancements and refactors (#576) ([0b2750d](https://github.com/readmeio/rdme/commit/0b2750d)), closes [#576](https://github.com/readmeio/rdme/issues/576)
- fix: log typo (#580) ([2007017](https://github.com/readmeio/rdme/commit/2007017)), closes [#580](https://github.com/readmeio/rdme/issues/580)
- fix: quieter log outputs when installing GHA (#566) ([6430ff2](https://github.com/readmeio/rdme/commit/6430ff2)), closes [#566](https://github.com/readmeio/rdme/issues/566)
- fix: typo in command arg description ([7d469fe](https://github.com/readmeio/rdme/commit/7d469fe))
- fix(openapi): stricter tests, `create` flag edge case (#585) ([05e8d78](https://github.com/readmeio/rdme/commit/05e8d78)), closes [#585](https://github.com/readmeio/rdme/issues/585)
- test: fix snapshot ([717616e](https://github.com/readmeio/rdme/commit/717616e))
- test: stricter test assertions ([5be730c](https://github.com/readmeio/rdme/commit/5be730c))
- test(openapi): fix a few incorrect mocks (#584) ([5a368ab](https://github.com/readmeio/rdme/commit/5a368ab)), closes [#584](https://github.com/readmeio/rdme/issues/584)
- docs: add description of `--useSpecVersion` ([df8e224](https://github.com/readmeio/rdme/commit/df8e224))
- docs: fix `npx` usage ([3c9f4bf](https://github.com/readmeio/rdme/commit/3c9f4bf))
- docs(markdown sync): typos, grammar, clarifications ([e611d14](https://github.com/readmeio/rdme/commit/e611d14))
- refactor: consolidate auth checks (#562) ([fba45ad](https://github.com/readmeio/rdme/commit/fba45ad)), closes [#562](https://github.com/readmeio/rdme/issues/562)
- refactor: migrate from `enquirer` to `prompts` (#570) ([8714967](https://github.com/readmeio/rdme/commit/8714967)), closes [#570](https://github.com/readmeio/rdme/issues/570)
- refactor(openapi): DRY and reorg (#556) ([9ec4ad6](https://github.com/readmeio/rdme/commit/9ec4ad6)), closes [#556](https://github.com/readmeio/rdme/issues/556)
- ci: optimize test runs and add docs syncing dry run (#565) ([e75e36e](https://github.com/readmeio/rdme/commit/e75e36e)), closes [#565](https://github.com/readmeio/rdme/issues/565)
- Update .npmignore ([243c8b0](https://github.com/readmeio/rdme/commit/243c8b0))
- revert: keep `getNodeVersion` as JS ([d58df63](https://github.com/readmeio/rdme/commit/d58df63))

## 7.5.0 (2022-07-28)

- docs: guidance on custompages + changelog (#548) ([e504b5e](https://github.com/readmeio/rdme/commit/e504b5e)), closes [#548](https://github.com/readmeio/rdme/issues/548)
- feat: add retag-release workflow to add a vX.Y.Z tag for our GitHub Action (#545) ([d600ef4](https://github.com/readmeio/rdme/commit/d600ef4)), closes [#545](https://github.com/readmeio/rdme/issues/545)
- feat: changelog endpoints (#543) ([9d1bcec](https://github.com/readmeio/rdme/commit/9d1bcec)), closes [#543](https://github.com/readmeio/rdme/issues/543)
- feat: custom pages support (#547) ([af61f7e](https://github.com/readmeio/rdme/commit/af61f7e)), closes [#547](https://github.com/readmeio/rdme/issues/547) [#549](https://github.com/readmeio/rdme/issues/549) [#550](https://github.com/readmeio/rdme/issues/550) [#545](https://github.com/readmeio/rdme/issues/545)
- fix: capitalizing `markdown` in command help screens ([c7e53a2](https://github.com/readmeio/rdme/commit/c7e53a2))
- fix: correct position on changelogs:single ([fe24984](https://github.com/readmeio/rdme/commit/fe24984))
- refactor: rename `category` to `cmdCategory` in `Command` class (#544) ([5ca2f06](https://github.com/readmeio/rdme/commit/5ca2f06)), closes [#544](https://github.com/readmeio/rdme/issues/544)
- refactor: split out fixtures, test cleanup (#542) ([da0f370](https://github.com/readmeio/rdme/commit/da0f370)), closes [#542](https://github.com/readmeio/rdme/issues/542)
- refactor(docs): consolidate logic (#540) ([9d9e40c](https://github.com/readmeio/rdme/commit/9d9e40c)), closes [#540](https://github.com/readmeio/rdme/issues/540)

## 7.4.0 (2022-07-21)

- docs: add some 2fa language (#537) ([dbd6930](https://github.com/readmeio/rdme/commit/dbd6930)), closes [#537](https://github.com/readmeio/rdme/issues/537)
- docs: rearrange categories section ([12f5341](https://github.com/readmeio/rdme/commit/12f5341))
- docs: remove duplicated commit conventions ([46cf29e](https://github.com/readmeio/rdme/commit/46cf29e))
- feat: add `categories` and `categories:create` (#530) ([bbb5e03](https://github.com/readmeio/rdme/commit/bbb5e03)), closes [#530](https://github.com/readmeio/rdme/issues/530)
- feat: add `docs:single` (#529) ([01eb66d](https://github.com/readmeio/rdme/commit/01eb66d)), closes [#529](https://github.com/readmeio/rdme/issues/529)
- feat: better error-handling for non-JSON responses (#538) ([60b7f8f](https://github.com/readmeio/rdme/commit/60b7f8f)), closes [#538](https://github.com/readmeio/rdme/issues/538)
- feat(config): add ability to override host + hub (#535) ([122ba5c](https://github.com/readmeio/rdme/commit/122ba5c)), closes [#535](https://github.com/readmeio/rdme/issues/535)
- fix(openapi): clearer copy, smol refactors (#536) ([06ee0b1](https://github.com/readmeio/rdme/commit/06ee0b1)), closes [#536](https://github.com/readmeio/rdme/issues/536)
- chore(ci): rename step for clarity ([89ed381](https://github.com/readmeio/rdme/commit/89ed381))
- chore(dependabot): add update-notifier to ignore list ([ab0a791](https://github.com/readmeio/rdme/commit/ab0a791))
- chore(deps-dev): bump jest from 28.1.1 to 28.1.2 (#532) ([3db1876](https://github.com/readmeio/rdme/commit/3db1876)), closes [#532](https://github.com/readmeio/rdme/issues/532)
- chore(deps-dev): bump nock from 13.2.7 to 13.2.8 (#534) ([21e5511](https://github.com/readmeio/rdme/commit/21e5511)), closes [#534](https://github.com/readmeio/rdme/issues/534)
- ci: run tests on `pull_request` event (#531) ([e8516b7](https://github.com/readmeio/rdme/commit/e8516b7)), closes [#531](https://github.com/readmeio/rdme/issues/531)

## 7.3.0 (2022-06-23)

- chore(deps-dev): bump @readme/oas-examples from 5.3.0 to 5.4.0 (#524) ([6fd6fc4](https://github.com/readmeio/rdme/commit/6fd6fc4)), closes [#524](https://github.com/readmeio/rdme/issues/524)
- chore(deps-dev): eslint config and friends ([a0ee623](https://github.com/readmeio/rdme/commit/a0ee623))
- chore(deps): bump @actions/core from 1.8.2 to 1.9.0 (#527) ([c9f2398](https://github.com/readmeio/rdme/commit/c9f2398)), closes [#527](https://github.com/readmeio/rdme/issues/527)
- fix: eslint issues ([9791450](https://github.com/readmeio/rdme/commit/9791450))
- test(openapi/validate): cleanup 🧹 (#520) ([66e8efe](https://github.com/readmeio/rdme/commit/66e8efe)), closes [#520](https://github.com/readmeio/rdme/issues/520)
- perf(openapi): upload improvements (#518) ([e1aeac0](https://github.com/readmeio/rdme/commit/e1aeac0)), closes [#518](https://github.com/readmeio/rdme/issues/518)
- ci(CodeQL): add config (#521) ([6dc896c](https://github.com/readmeio/rdme/commit/6dc896c)), closes [#521](https://github.com/readmeio/rdme/issues/521)

## <small>7.2.2 (2022-06-16)</small>

- feat: support `.yml` files for auto-uploading (#517) ([467d5de](https://github.com/readmeio/rdme/commit/467d5de)), closes [#517](https://github.com/readmeio/rdme/issues/517)

## <small>7.2.1 (2022-06-15)</small>

- chore: small comment tweak ([d086cb0](https://github.com/readmeio/rdme/commit/d086cb0))
- chore(deps-dev): bump @readme/eslint-config from 8.7.0 to 8.7.3 (#505) ([53e2c93](https://github.com/readmeio/rdme/commit/53e2c93)), closes [#505](https://github.com/readmeio/rdme/issues/505)
- chore(deps-dev): bump @readme/eslint-config from 8.7.3 to 8.7.5 (#514) ([589b82b](https://github.com/readmeio/rdme/commit/589b82b)), closes [#514](https://github.com/readmeio/rdme/issues/514)
- chore(deps-dev): bump @readme/oas-examples from 5.1.1 to 5.2.0 (#512) ([42ac1d4](https://github.com/readmeio/rdme/commit/42ac1d4)), closes [#512](https://github.com/readmeio/rdme/issues/512)
- chore(deps-dev): bump eslint from 8.13.0 to 8.14.0 (#502) ([de2a611](https://github.com/readmeio/rdme/commit/de2a611)), closes [#502](https://github.com/readmeio/rdme/issues/502)
- chore(deps-dev): bump eslint from 8.14.0 to 8.16.0 (#511) ([f64cf9b](https://github.com/readmeio/rdme/commit/f64cf9b)), closes [#511](https://github.com/readmeio/rdme/issues/511)
- chore(deps-dev): bump jest from 27.5.1 to 28.0.3 (#501) ([09f7f5f](https://github.com/readmeio/rdme/commit/09f7f5f)), closes [#501](https://github.com/readmeio/rdme/issues/501)
- chore(deps-dev): bump jest from 28.0.3 to 28.1.0 (#513) ([5409dd6](https://github.com/readmeio/rdme/commit/5409dd6)), closes [#513](https://github.com/readmeio/rdme/issues/513)
- chore(deps-dev): bumping out of date dev deps ([97816f3](https://github.com/readmeio/rdme/commit/97816f3))
- chore(deps): bump @actions/core from 1.6.0 to 1.7.0 (#503) ([8027bec](https://github.com/readmeio/rdme/commit/8027bec)), closes [#503](https://github.com/readmeio/rdme/issues/503)
- chore(deps): bump @actions/core from 1.7.0 to 1.8.2 (#510) ([49b0c70](https://github.com/readmeio/rdme/commit/49b0c70)), closes [#510](https://github.com/readmeio/rdme/issues/510)
- chore(deps): bump command-line-usage from 6.1.1 to 6.1.3 (#504) ([456c0f7](https://github.com/readmeio/rdme/commit/456c0f7)), closes [#504](https://github.com/readmeio/rdme/issues/504)
- chore(deps): bump github/codeql-action from 1 to 2 (#500) ([1be275f](https://github.com/readmeio/rdme/commit/1be275f)), closes [#500](https://github.com/readmeio/rdme/issues/500)
- fix: don't log API Key (#516) ([556834c](https://github.com/readmeio/rdme/commit/556834c)), closes [#516](https://github.com/readmeio/rdme/issues/516)
- docs: make slug guidance a header section ([4a51cf1](https://github.com/readmeio/rdme/commit/4a51cf1))
- ci: use org secret instead ([6dbcd4c](https://github.com/readmeio/rdme/commit/6dbcd4c))

## 7.2.0 (2022-04-20)

- feat: adding support for node 18 (#495) ([774407d](https://github.com/readmeio/rdme/commit/774407d)), closes [#495](https://github.com/readmeio/rdme/issues/495)
- feat(help): typos, add `rdme` version (#493) ([fddb614](https://github.com/readmeio/rdme/commit/fddb614)), closes [#493](https://github.com/readmeio/rdme/issues/493)
- chore: add clarifying comment ([d331343](https://github.com/readmeio/rdme/commit/d331343))
- docs: embed loom video (#494) ([b799547](https://github.com/readmeio/rdme/commit/b799547)), closes [#494](https://github.com/readmeio/rdme/issues/494)

## <small>7.1.1 (2022-04-13)</small>

- fix: unsupported version error message having double "v"s (#492) ([c422efb](https://github.com/readmeio/rdme/commit/c422efb)), closes [#492](https://github.com/readmeio/rdme/issues/492)
- docs: minor typo and formatting fix ([6ea59ea](https://github.com/readmeio/rdme/commit/6ea59ea))
- docs(`docs`): clarify slug handling (#491) ([715140c](https://github.com/readmeio/rdme/commit/715140c)), closes [#491](https://github.com/readmeio/rdme/issues/491)

## 7.1.0 (2022-04-12)

- feat: extending support to node 17 (#490) ([3d3985d](https://github.com/readmeio/rdme/commit/3d3985d)), closes [#490](https://github.com/readmeio/rdme/issues/490)
- fix: messy issues with nodeVersionUtils helper needing semver installed (#489) ([bccff2c](https://github.com/readmeio/rdme/commit/bccff2c)), closes [#489](https://github.com/readmeio/rdme/issues/489)

## <small>7.0.3 (2022-04-01)</small>

- fix: our broken set-version-output script (#488) ([832768c](https://github.com/readmeio/rdme/commit/832768c)), closes [#488](https://github.com/readmeio/rdme/issues/488)
- feat: throwing error messaging on node 12 being unsupported (#486) ([e991ef6](https://github.com/readmeio/rdme/commit/e991ef6)), closes [#486](https://github.com/readmeio/rdme/issues/486)
- chore(deps): bump debug from 4.3.3 to 4.3.4 (#487) ([d848ff4](https://github.com/readmeio/rdme/commit/d848ff4)), closes [#487](https://github.com/readmeio/rdme/issues/487)

## <small>7.0.2 (2022-03-31)</small>

- chore: update step name to reflect actual behavior ([393ddb1](https://github.com/readmeio/rdme/commit/393ddb1))
- chore(deps-dev): bumping out of date dev deps (#485) ([d361a0b](https://github.com/readmeio/rdme/commit/d361a0b)), closes [#485](https://github.com/readmeio/rdme/issues/485)
- chore(deps): bump minimist from 1.2.5 to 1.2.6 (#481) ([e23bfd0](https://github.com/readmeio/rdme/commit/e23bfd0)), closes [#481](https://github.com/readmeio/rdme/issues/481)
- feat(openapi): specify spec path and type in success response (#480) ([3a32cc2](https://github.com/readmeio/rdme/commit/3a32cc2)), closes [#480](https://github.com/readmeio/rdme/issues/480)
- fix: upgrading oas-normalize to support openapi 3.1 $ref + description (#484) ([7ffc1f5](https://github.com/readmeio/rdme/commit/7ffc1f5)), closes [#484](https://github.com/readmeio/rdme/issues/484)
- docs: small language tweak to use an additional variable ([b92a55c](https://github.com/readmeio/rdme/commit/b92a55c))
- docs: update GHA description ([bb69d37](https://github.com/readmeio/rdme/commit/bb69d37))
- docs: use variables ([c84550f](https://github.com/readmeio/rdme/commit/c84550f))

## <small>7.0.1 (2022-03-18)</small>

- fix: upgrading oas-normalize to fix a bug with a nested babel dep ([ec6f35a](https://github.com/readmeio/rdme/commit/ec6f35a))
- docs(GHA): checkout guidance, workflow triggers (#479) ([67d7640](https://github.com/readmeio/rdme/commit/67d7640)), closes [#479](https://github.com/readmeio/rdme/issues/479)
- chore: rename file and docs ([ace94f7](https://github.com/readmeio/rdme/commit/ace94f7))

## 7.0.0 (2022-03-10)

> v7 of `rdme` is a massive release that includes first-class GitHub Actions support, a new dry run flag for the `docs` command, and lots of improvements to our documentation. This release includes several breaking changes:
>
> - Removed the `oas` command
> - Dropped support for Node 12
> - Dropped support for the `--token` option in the `openapi` command

- chore: drop support for `oas` command (#448) ([4d42700](https://github.com/readmeio/rdme/commit/4d42700)), closes [#448](https://github.com/readmeio/rdme/issues/448)
- chore: remove deprecated `token` parameter (#451) ([3e595d4](https://github.com/readmeio/rdme/commit/3e595d4)), closes [#451](https://github.com/readmeio/rdme/issues/451)
- chore(deps-dev): bump @readme/eslint-config from 8.2.0 to 8.4.2 (#458) ([934e96e](https://github.com/readmeio/rdme/commit/934e96e)), closes [#458](https://github.com/readmeio/rdme/issues/458)
- chore(deps-dev): bump eslint from 8.8.0 to 8.10.0 (#461) ([e4e9ac1](https://github.com/readmeio/rdme/commit/e4e9ac1)), closes [#461](https://github.com/readmeio/rdme/issues/461)
- chore(deps-dev): bump jest from 27.4.7 to 27.5.1 (#462) ([46793d3](https://github.com/readmeio/rdme/commit/46793d3)), closes [#462](https://github.com/readmeio/rdme/issues/462)
- chore(deps-dev): bump nock from 13.2.2 to 13.2.4 (#457) ([ce0a7b5](https://github.com/readmeio/rdme/commit/ce0a7b5)), closes [#457](https://github.com/readmeio/rdme/issues/457)
- chore(deps): bump actions/checkout from 2.4.0 to 3 (#478) ([f055125](https://github.com/readmeio/rdme/commit/f055125)), closes [#478](https://github.com/readmeio/rdme/issues/478)
- chore(deps): bump actions/setup-node from 2.5.1 to 3 (#459) ([e6644eb](https://github.com/readmeio/rdme/commit/e6644eb)), closes [#459](https://github.com/readmeio/rdme/issues/459)
- chore(deps): bump to setup-node v3 in action (#465) ([cb6b2b3](https://github.com/readmeio/rdme/commit/cb6b2b3)), closes [#465](https://github.com/readmeio/rdme/issues/465)
- chore(deps): bumping out of date deps (#477) ([440c2d0](https://github.com/readmeio/rdme/commit/440c2d0)), closes [#477](https://github.com/readmeio/rdme/issues/477)
- ci(GHA): drop `actions/setup-node` (#476) ([14895a1](https://github.com/readmeio/rdme/commit/14895a1)), closes [#476](https://github.com/readmeio/rdme/issues/476)
- docs: bring alex into build process (#469) ([2995f49](https://github.com/readmeio/rdme/commit/2995f49)), closes [#469](https://github.com/readmeio/rdme/issues/469)
- docs: link touch-ups + fixes ([154aa0f](https://github.com/readmeio/rdme/commit/154aa0f))
- docs: remove duplicated community files (#472) ([7b75047](https://github.com/readmeio/rdme/commit/7b75047)), closes [#472](https://github.com/readmeio/rdme/issues/472)
- docs(docs): guidance on `--dryRun` flag and debugging ([e6b946a](https://github.com/readmeio/rdme/commit/e6b946a))
- docs(GHA): small updates (#468) ([f05d8f1](https://github.com/readmeio/rdme/commit/f05d8f1)), closes [#468](https://github.com/readmeio/rdme/issues/468)
- docs(legacy): add clarity around `readme-oas-key` (#464) ([41d7597](https://github.com/readmeio/rdme/commit/41d7597)), closes [#464](https://github.com/readmeio/rdme/issues/464)
- docs(legacy): adjust emoji in callout ([53c554a](https://github.com/readmeio/rdme/commit/53c554a))
- fix: a weirdly written promise (#463) ([6827352](https://github.com/readmeio/rdme/commit/6827352)), closes [#463](https://github.com/readmeio/rdme/issues/463)
- fix(docs): github secrets usage (#471) ([5ca626f](https://github.com/readmeio/rdme/commit/5ca626f)), closes [#471](https://github.com/readmeio/rdme/issues/471)
- fix(GHA): remove `chalk` overrides from error annotations (#466) ([0c7e364](https://github.com/readmeio/rdme/commit/0c7e364)), closes [#466](https://github.com/readmeio/rdme/issues/466)
- feat: dropping support for node 12 (#440) ([e1552db](https://github.com/readmeio/rdme/commit/e1552db)), closes [#440](https://github.com/readmeio/rdme/issues/440)
- feat(docs): add `--dryRun` option (#454) ([f86b5c6](https://github.com/readmeio/rdme/commit/f86b5c6)), closes [#454](https://github.com/readmeio/rdme/issues/454) [/github.com/readmeio/rdme/pull/454#discussion_r815541984](https://github.com//github.com/readmeio/rdme/pull/454/issues/discussion_r815541984)

## 6.5.0 (2022-03-01)

With this release, we are officially shipping first-class support for GitHub Actions within `rdme` 🚀 this means you can use the power of `rdme` to sync your OpenAPI definitions and Markdown files to ReadMe any time you make changes on GitHub.

Alongside this change, this release includes major documentation updates and support for relative external references when syncing OpenAPI definitions (thanks [@jdecool](https://github.com/jdecool))!

- docs: add contributing guidelines (#442) ([9f86fa0](https://github.com/readmeio/rdme/commit/9f86fa0)), closes [#442](https://github.com/readmeio/rdme/issues/442)
- docs: add GitHub Actions guidance (#439) ([3803172](https://github.com/readmeio/rdme/commit/3803172)), closes [#439](https://github.com/readmeio/rdme/issues/439) [/github.com/readmeio/rdme/pull/439#discussion_r814304680](https://github.com//github.com/readmeio/rdme/pull/439/issues/discussion_r814304680)
- docs: legacy GitHub Action docs (#452) ([518cfd5](https://github.com/readmeio/rdme/commit/518cfd5)), closes [#452](https://github.com/readmeio/rdme/issues/452) [/github.com/readmeio/rdme/pull/439#discussion_r814304680](https://github.com//github.com/readmeio/rdme/pull/439/issues/discussion_r814304680)
- docs: run VSCode formatter, fix TOC (#438) ([d45d9df](https://github.com/readmeio/rdme/commit/d45d9df)), closes [#438](https://github.com/readmeio/rdme/issues/438)
- docs: update Action metadata (#441) ([1341917](https://github.com/readmeio/rdme/commit/1341917)), closes [#441](https://github.com/readmeio/rdme/issues/441)
- docs(openapi): update working directory usage (#453) ([e1745bc](https://github.com/readmeio/rdme/commit/e1745bc)), closes [#453](https://github.com/readmeio/rdme/issues/453)
- feat: add GitHub-specific request headers (#443) ([bf20f2d](https://github.com/readmeio/rdme/commit/bf20f2d)), closes [#443](https://github.com/readmeio/rdme/issues/443)
- feat: add workdir arg to openapi command (#450) ([20c1659](https://github.com/readmeio/rdme/commit/20c1659)), closes [#450](https://github.com/readmeio/rdme/issues/450)
- feat: add wrapper for GitHub Actions (#437) ([f0b9d11](https://github.com/readmeio/rdme/commit/f0b9d11)), closes [#437](https://github.com/readmeio/rdme/issues/437)
- feat: debugging support (#446) ([bdb3c6c](https://github.com/readmeio/rdme/commit/bdb3c6c)), closes [#446](https://github.com/readmeio/rdme/issues/446) [/github.com/readmeio/rdme/pull/446#discussion_r813558777](https://github.com//github.com/readmeio/rdme/pull/446/issues/discussion_r813558777)
- fix: properly call `isGHA()` check ([f563fb6](https://github.com/readmeio/rdme/commit/f563fb6))
- chore: bumping the license year ([9cbcaef](https://github.com/readmeio/rdme/commit/9cbcaef))

## 6.4.0 (2022-02-02)

- feat: add update-notifier to warn when using an old version of rdme (#435) ([8daf569](https://github.com/readmeio/rdme/commit/8daf569)), closes [#435](https://github.com/readmeio/rdme/issues/435)
- feat: sending a custom rdme user agent with all requests (#436) ([bec8c36](https://github.com/readmeio/rdme/commit/bec8c36)), closes [#436](https://github.com/readmeio/rdme/issues/436)

## <small>6.3.2 (2022-02-01)</small>

- chore(deps-dev): bump @readme/eslint-config from 8.1.1 to 8.2.0 (#434) ([f427f97](https://github.com/readmeio/rdme/commit/f427f97)), closes [#434](https://github.com/readmeio/rdme/issues/434)
- chore(deps-dev): bump @readme/oas-examples from 4.3.3 to 4.4.0 (#432) ([bd57fc4](https://github.com/readmeio/rdme/commit/bd57fc4)), closes [#432](https://github.com/readmeio/rdme/issues/432)
- chore(deps-dev): bump eslint from 8.6.0 to 8.8.0 (#431) ([4bfa6c7](https://github.com/readmeio/rdme/commit/4bfa6c7)), closes [#431](https://github.com/readmeio/rdme/issues/431)
- chore(deps-dev): bump jest from 27.4.5 to 27.4.7 (#430) ([c34cf5d](https://github.com/readmeio/rdme/commit/c34cf5d)), closes [#430](https://github.com/readmeio/rdme/issues/430)
- chore(deps-dev): bump nock from 13.2.1 to 13.2.2 (#429) ([4896c7b](https://github.com/readmeio/rdme/commit/4896c7b)), closes [#429](https://github.com/readmeio/rdme/issues/429)
- chore(deps): bump command-line-args from 5.2.0 to 5.2.1 (#428) ([ef17420](https://github.com/readmeio/rdme/commit/ef17420)), closes [#428](https://github.com/readmeio/rdme/issues/428)
- chore(deps): bump config from 3.3.3 to 3.3.7 (#433) ([60a765c](https://github.com/readmeio/rdme/commit/60a765c)), closes [#433](https://github.com/readmeio/rdme/issues/433)

## 6.3.0 (2022-01-12)

- refactor: commands into command classes (#424) ([7b8b378](https://github.com/readmeio/rdme/commit/7b8b378)), closes [#424](https://github.com/readmeio/rdme/issues/424)
- fix: quirks with version commands and config retrieval (#423) ([026c633](https://github.com/readmeio/rdme/commit/026c633)), closes [#423](https://github.com/readmeio/rdme/issues/423)
- ci: tweak ESLint config, small refactors (#422) ([f842480](https://github.com/readmeio/rdme/commit/f842480)), closes [#422](https://github.com/readmeio/rdme/issues/422)

## <small>6.2.1 (2022-01-04)</small>

- fix(docs): directory sync fix + test bed rewrites (#421) ([b793afc](https://github.com/readmeio/rdme/commit/b793afc)), closes [#421](https://github.com/readmeio/rdme/issues/421)

## 6.2.0 (2022-01-03)

> 🚦 This includes some upgrades to our internal OpenAPI/Swagger definition parsing engine, [@readme/openapi-parser](https://npm.im/@readme/openapi-parser), to expand validation to a number of new aspects of the specifications:
>
> - Duplicate parameters
> - Paths with parameters with no parameter schemas
> - Duplicate operation IDs
> - Invalid discriminators
> - `type: array` with no `items`
> - And more...
>
> If you have issues with any of these new validations please reach out to us either through an rdme GitHub ticket or our support team at support@readme.io

- chore(deps-dev): bump @readme/eslint-config from 8.0.2 to 8.1.1 (#416) ([d057914](https://github.com/readmeio/rdme/commit/d057914)), closes [#416](https://github.com/readmeio/rdme/issues/416)
- chore(deps-dev): bump eslint from 8.3.0 to 8.6.0 (#418) ([4dbab7c](https://github.com/readmeio/rdme/commit/4dbab7c)), closes [#418](https://github.com/readmeio/rdme/issues/418)
- chore(deps-dev): bump jest from 27.4.3 to 27.4.5 (#419) ([e9557bb](https://github.com/readmeio/rdme/commit/e9557bb)), closes [#419](https://github.com/readmeio/rdme/issues/419)
- chore(deps-dev): bump prettier from 2.5.0 to 2.5.1 (#415) ([6007eb1](https://github.com/readmeio/rdme/commit/6007eb1)), closes [#415](https://github.com/readmeio/rdme/issues/415)
- chore(deps): bump actions/setup-node from 2.5.0 to 2.5.1 (#413) ([c5a159f](https://github.com/readmeio/rdme/commit/c5a159f)), closes [#413](https://github.com/readmeio/rdme/issues/413)
- chore(deps): bump cli-table from 0.3.9 to 0.3.11 (#414) ([4b2c140](https://github.com/readmeio/rdme/commit/4b2c140)), closes [#414](https://github.com/readmeio/rdme/issues/414)
- chore(deps): bump oas from 17.3.1 to 17.4.0 (#417) ([45841dc](https://github.com/readmeio/rdme/commit/45841dc)), closes [#417](https://github.com/readmeio/rdme/issues/417)
- chore(deps): bump parse-link-header from 1.0.1 to 2.0.0 (#412) ([8557a1d](https://github.com/readmeio/rdme/commit/8557a1d)), closes [#412](https://github.com/readmeio/rdme/issues/412)
- chore(deps): upgrading oas-related deps (#420) ([02f748d](https://github.com/readmeio/rdme/commit/02f748d)), closes [#420](https://github.com/readmeio/rdme/issues/420)
- fix(openapi): error handling for incorrect project and version flags (#411) ([431a7db](https://github.com/readmeio/rdme/commit/431a7db)), closes [#411](https://github.com/readmeio/rdme/issues/411)
- refactor(open/openapi/validate): return promises, fix tests (#410) ([8b9ad4b](https://github.com/readmeio/rdme/commit/8b9ad4b)), closes [#410](https://github.com/readmeio/rdme/issues/410)

## <small>6.1.3 (2021-12-17)</small>

- fix(openapi): return rejected `Promise` if spec uploads fail (#409) ([e282b54](https://github.com/readmeio/rdme/commit/e282b54)), closes [#409](https://github.com/readmeio/rdme/issues/409)

## <small>6.1.2 (2021-12-16)</small>

- ci: drop the npm@7 requirement before installing deps in ci (#408) ([fd7dace](https://github.com/readmeio/rdme/commit/fd7dace)), closes [#408](https://github.com/readmeio/rdme/issues/408)
- docs: add/improve our command warnings (#406) ([2228c2c](https://github.com/readmeio/rdme/commit/2228c2c)), closes [#406](https://github.com/readmeio/rdme/issues/406)

## <small>6.1.1 (2021-12-13)</small>

- docs: add docs on validation, fix TOC (#405) ([d433c2f](https://github.com/readmeio/rdme/commit/d433c2f)), closes [#405](https://github.com/readmeio/rdme/issues/405)
- feat(versions): stringify JSON for `--raw` option (#404) ([ce651e9](https://github.com/readmeio/rdme/commit/ce651e9)), closes [#404](https://github.com/readmeio/rdme/issues/404)

## 6.0.0 (2021-12-03)

- docs: removing a dead link from the readme ([4b5308f](https://github.com/readmeio/rdme/commit/4b5308f))
- docs: updating the readme to reflect our coming OpenAPI 3.1 support ([321d94b](https://github.com/readmeio/rdme/commit/321d94b))
- feat: adding support for OpenAPI 3.1 (#378) ([2a6a240](https://github.com/readmeio/rdme/commit/2a6a240)), closes [#378](https://github.com/readmeio/rdme/issues/378)
- feat: overhauling the help screen generator so it's consistent everywhere (#397) ([69fadd3](https://github.com/readmeio/rdme/commit/69fadd3)), closes [#397](https://github.com/readmeio/rdme/issues/397)
- feat: swapping out the colors library for chalk (#396) ([7f252ae](https://github.com/readmeio/rdme/commit/7f252ae)), closes [#396](https://github.com/readmeio/rdme/issues/396)
- chore: removing string templating where are aren't inserting vars ([738b70d](https://github.com/readmeio/rdme/commit/738b70d))
- chore(deps-dev): bump jest from 27.2.4 to 27.3.1 (#383) ([0a0ae53](https://github.com/readmeio/rdme/commit/0a0ae53)), closes [#383](https://github.com/readmeio/rdme/issues/383)
- chore(deps-dev): bump jest from 27.3.1 to 27.4.2 (#393) ([ad8f623](https://github.com/readmeio/rdme/commit/ad8f623)), closes [#393](https://github.com/readmeio/rdme/issues/393)
- chore(deps-dev): bump jest from 27.4.2 to 27.4.3 (#400) ([2053211](https://github.com/readmeio/rdme/commit/2053211)), closes [#400](https://github.com/readmeio/rdme/issues/400)
- chore(deps-dev): bump nock from 13.1.3 to 13.1.4 (#381) ([6322c30](https://github.com/readmeio/rdme/commit/6322c30)), closes [#381](https://github.com/readmeio/rdme/issues/381)
- chore(deps-dev): bump nock from 13.1.4 to 13.2.1 (#394) ([c4f0f72](https://github.com/readmeio/rdme/commit/c4f0f72)), closes [#394](https://github.com/readmeio/rdme/issues/394)
- chore(deps-dev): bump prettier from 2.4.1 to 2.5.0 (#391) ([718ef53](https://github.com/readmeio/rdme/commit/718ef53)), closes [#391](https://github.com/readmeio/rdme/issues/391)
- chore(deps-dev): upgrading eslint and @readme/eslint-config ([b2f91ef](https://github.com/readmeio/rdme/commit/b2f91ef))
- chore(deps): bump actions/checkout from 2.3.4 to 2.3.5 (#382) ([905a553](https://github.com/readmeio/rdme/commit/905a553)), closes [#382](https://github.com/readmeio/rdme/issues/382)
- chore(deps): bump actions/checkout from 2.3.5 to 2.4.0 (#390) ([fa35d15](https://github.com/readmeio/rdme/commit/fa35d15)), closes [#390](https://github.com/readmeio/rdme/issues/390)
- chore(deps): bump actions/setup-node from 2.4.1 to 2.5.0 (#392) ([de533c5](https://github.com/readmeio/rdme/commit/de533c5)), closes [#392](https://github.com/readmeio/rdme/issues/392)
- chore(deps): bump cli-table from 0.3.1 to 0.3.9 (#395) ([f2552f2](https://github.com/readmeio/rdme/commit/f2552f2)), closes [#395](https://github.com/readmeio/rdme/issues/395)
- chore(deps): bump node-fetch from 2.6.5 to 2.6.6 (#385) ([f1dc3e0](https://github.com/readmeio/rdme/commit/f1dc3e0)), closes [#385](https://github.com/readmeio/rdme/issues/385)
- chore(deps): bump open from 8.2.1 to 8.4.0 (#384) ([3f0eaa7](https://github.com/readmeio/rdme/commit/3f0eaa7)), closes [#384](https://github.com/readmeio/rdme/issues/384)
- chore(deps): bump tmp-promise from 3.0.2 to 3.0.3 (#379) ([9fb4bef](https://github.com/readmeio/rdme/commit/9fb4bef)), closes [#379](https://github.com/readmeio/rdme/issues/379)
- ci: cleaning up the codeql workflow ([660b925](https://github.com/readmeio/rdme/commit/660b925))

## 5.2.0 (2021-10-05)

- chore: cleaning up some funky test logic ([3144e64](https://github.com/readmeio/rdme/commit/3144e64))
- chore(deps-dev): bump @readme/eslint-config from 7.1.1 to 7.2.2 (#377) ([0e55604](https://github.com/readmeio/rdme/commit/0e55604)), closes [#377](https://github.com/readmeio/rdme/issues/377)
- chore(deps-dev): bump jest from 27.2.0 to 27.2.4 (#372) ([c726b18](https://github.com/readmeio/rdme/commit/c726b18)), closes [#372](https://github.com/readmeio/rdme/issues/372)
- chore(deps): bump actions/setup-node from 2.4.0 to 2.4.1 (#370) ([73d217d](https://github.com/readmeio/rdme/commit/73d217d)), closes [#370](https://github.com/readmeio/rdme/issues/370)
- chore(deps): bump node-fetch from 2.6.1 to 2.6.5 (#373) ([fd383f9](https://github.com/readmeio/rdme/commit/fd383f9)), closes [#373](https://github.com/readmeio/rdme/issues/373)
- chore(deps): bump oas-normalize from 4.0.1 to 4.0.2 (#374) ([8cdefcc](https://github.com/readmeio/rdme/commit/8cdefcc)), closes [#374](https://github.com/readmeio/rdme/issues/374)
- chore(deps): bump oas-normalize from 4.0.2 to 4.0.3 (#376) ([58d6ac4](https://github.com/readmeio/rdme/commit/58d6ac4)), closes [#376](https://github.com/readmeio/rdme/issues/376)
- ci: ignoring table-layout from dependabot because its now an esm-only pkg ([94bbcbe](https://github.com/readmeio/rdme/commit/94bbcbe))
- fix: allow customers to define the slug in the metadata (#375) ([137411d](https://github.com/readmeio/rdme/commit/137411d)), closes [#375](https://github.com/readmeio/rdme/issues/375)
- docs: adding a code of conduct ([35023d7](https://github.com/readmeio/rdme/commit/35023d7))

## <small>5.1.4 (2021-09-16)</small>

- chore(deps-dev): bumping deps ([3c59ca1](https://github.com/readmeio/rdme/commit/3c59ca1))
- chore(deps): bumping the oas dep ([398d492](https://github.com/readmeio/rdme/commit/398d492))
- docs: adding a security policy ([8686a3e](https://github.com/readmeio/rdme/commit/8686a3e))

## <small>5.1.3 (2021-09-01)</small>

- chore(deps-dev): bump @readme/eslint-config from 6.0.0 to 6.1.0 (#366) ([b0dde02](https://github.com/readmeio/rdme/commit/b0dde02)), closes [#366](https://github.com/readmeio/rdme/issues/366)
- chore(deps-dev): bump jest from 27.0.6 to 27.1.0 (#365) ([3bcf8e1](https://github.com/readmeio/rdme/commit/3bcf8e1)), closes [#365](https://github.com/readmeio/rdme/issues/365)
- chore(deps-dev): removing conventional-changelog-cli in favor of npx ([f6d25b4](https://github.com/readmeio/rdme/commit/f6d25b4))
- chore(deps): bump oas from 14.3.1 to 14.4.0 (#364) ([31dbd7b](https://github.com/readmeio/rdme/commit/31dbd7b)), closes [#364](https://github.com/readmeio/rdme/issues/364)
- chore(deps): bump oas-normalize from 4.0.0 to 4.0.1 (#367) ([d48dedd](https://github.com/readmeio/rdme/commit/d48dedd)), closes [#367](https://github.com/readmeio/rdme/issues/367)
- ci: ignoring node-fetch updates because its now a pure esm package ([cc7aaca](https://github.com/readmeio/rdme/commit/cc7aaca))

## <small>5.1.2 (2021-08-26)</small>

- chore(deps): upgrading oas-normalize to resolve validation quirks (#362) ([27ab077](https://github.com/readmeio/rdme/commit/27ab077)), closes [#362](https://github.com/readmeio/rdme/issues/362)
- perf: stream bundled OpenAPI file instead of sending it wholesale (#361) ([8fbf131](https://github.com/readmeio/rdme/commit/8fbf131)), closes [#361](https://github.com/readmeio/rdme/issues/361)

## <small>5.1.1 (2021-08-26)</small>

- fix: don't send header values that are 'undefined' (#360) ([ae03c1e](https://github.com/readmeio/rdme/commit/ae03c1e)), closes [#360](https://github.com/readmeio/rdme/issues/360)

## 5.1.0 (2021-08-25)

- docs: update language to be more OpenAPI forward (#359) ([75636e9](https://github.com/readmeio/rdme/commit/75636e9)), closes [#359](https://github.com/readmeio/rdme/issues/359)
- chore(deps-dev): bump nock from 13.1.1 to 13.1.3 (#355) ([afe507f](https://github.com/readmeio/rdme/commit/afe507f)), closes [#355](https://github.com/readmeio/rdme/issues/355)
- chore(deps): bump actions/setup-node from 2.3.0 to 2.4.0 (#354) ([068a9d6](https://github.com/readmeio/rdme/commit/068a9d6)), closes [#354](https://github.com/readmeio/rdme/issues/354)
- chore(deps): bump form-data from 2.3.3 to 4.0.0 (#358) ([a3f9075](https://github.com/readmeio/rdme/commit/a3f9075)), closes [#358](https://github.com/readmeio/rdme/issues/358)
- chore(deps): bump oas from 14.0.0 to 14.3.1 (#356) ([8f10391](https://github.com/readmeio/rdme/commit/8f10391)), closes [#356](https://github.com/readmeio/rdme/issues/356)
- chore(deps): bump oas-normalize from 3.0.4 to 3.0.5 (#357) ([2eb3dda](https://github.com/readmeio/rdme/commit/2eb3dda)), closes [#357](https://github.com/readmeio/rdme/issues/357)
- ci: updating the dependabot label ([9428fa3](https://github.com/readmeio/rdme/commit/9428fa3))

## 5.0.0 (2021-08-20)

- feat: add $ref bundling to OpenAPI/Swagger command (#342) ([af3c7c2](https://github.com/readmeio/rdme/commit/af3c7c2)), closes [#342](https://github.com/readmeio/rdme/issues/342)
- feat: add version selection to all relevant commands (#344) ([d797d09](https://github.com/readmeio/rdme/commit/d797d09)), closes [#344](https://github.com/readmeio/rdme/issues/344)
- feat: Adds pagination to the OpenAPI command (#353) ([fb6ec65](https://github.com/readmeio/rdme/commit/fb6ec65)), closes [#353](https://github.com/readmeio/rdme/issues/353)
- feat: making the docs command recursive by default (#343) ([a7a5caa](https://github.com/readmeio/rdme/commit/a7a5caa)), closes [#343](https://github.com/readmeio/rdme/issues/343)
- chore(deps-dev): bumping dev deps ([a2446ec](https://github.com/readmeio/rdme/commit/a2446ec))
- chore(deps): bump actions/setup-node from 2.2.0 to 2.3.0 (#346) ([31cc6f2](https://github.com/readmeio/rdme/commit/31cc6f2)), closes [#346](https://github.com/readmeio/rdme/issues/346)
- chore(deps): bumping deps ([237961d](https://github.com/readmeio/rdme/commit/237961d))
- chore(deps): running npm audit ([e622ea2](https://github.com/readmeio/rdme/commit/e622ea2))
- chore(deps): upgrading oas and oas-normalize ([cfad0f5](https://github.com/readmeio/rdme/commit/cfad0f5))
- fix: command position sorting within the help screen (#341) ([14e26d4](https://github.com/readmeio/rdme/commit/14e26d4)), closes [#341](https://github.com/readmeio/rdme/issues/341)
- fix: replace `request-promise-native` with `node-fetch` (#352) ([74bad7d](https://github.com/readmeio/rdme/commit/74bad7d)), closes [#352](https://github.com/readmeio/rdme/issues/352)
- docs: minor changes to the readme ([25a909b](https://github.com/readmeio/rdme/commit/25a909b))

## 4.0.0 (2021-07-09)

> 🚨 With this release we no longer support Node 10.

- chore: directory spring cleaning (#327) ([314e74b](https://github.com/readmeio/rdme/commit/314e74b)), closes [#327](https://github.com/readmeio/rdme/issues/327)
- chore: re-running prettier to fix failing CI ([1e332be](https://github.com/readmeio/rdme/commit/1e332be))
- chore: running npm audit (#339) ([db0fcfd](https://github.com/readmeio/rdme/commit/db0fcfd)), closes [#339](https://github.com/readmeio/rdme/issues/339)
- chore(deps-dev): bump @readme/eslint-config from 3.4.0 to 4.0.0 ([#229](https://github.com/readmeio/rdme/issues/229), [#239](https://github.com/readmeio/rdme/issues/239), [#246](https://github.com/readmeio/rdme/issues/246), [#253](https://github.com/readmeio/rdme/issues/253), [#261](https://github.com/readmeio/rdme/issues/261), [#273](https://github.com/readmeio/rdme/issues/273))
- chore(deps-dev): bump conventional-changelog-cli from 2.0.34 to 2.1.1 ([#237](https://github.com/readmeio/rdme/issues/237), [#257](https://github.com/readmeio/rdme/issues/257))
- chore(deps-dev): bump eslint from 7.5.0 to 7.12.1 ([#228](https://github.com/readmeio/rdme/issues/228), [#242](https://github.com/readmeio/rdme/issues/242), [#244](https://github.com/readmeio/rdme/issues/244), [#254](https://github.com/readmeio/rdme/issues/254), [#260](https://github.com/readmeio/rdme/issues/260), [#271](https://github.com/readmeio/rdme/issues/271), [#276](https://github.com/readmeio/rdme/issues/276))
- chore(deps-dev): bump jest from 26.1.0 to 27.0.6 ([#226](https://github.com/readmeio/rdme/issues/226), [#233](https://github.com/readmeio/rdme/issues/233), [#235](https://github.com/readmeio/rdme/issues/235), [#255](https://github.com/readmeio/rdme/issues/255), [#258](https://github.com/readmeio/rdme/issues/258), [#337](https://github.com/readmeio/rdme/issues/337))
- chore(deps-dev): bump nock from 13.0.2 to 13.0.5 ([#227](https://github.com/readmeio/rdme/issues/227), [#236](https://github.com/readmeio/rdme/issues/236), [#259](https://github.com/readmeio/rdme/issues/259))
- chore(deps-dev): bump prettier from 2.0.5 to 2.3.2 ([#238](https://github.com/readmeio/rdme/issues/238), [#248](https://github.com/readmeio/rdme/issues/248), [#265](https://github.com/readmeio/rdme/issues/265), [#335](https://github.com/readmeio/rdme/issues/335))
- chore(deps): bump actions/checkout from v2.3.2 to v2.3.4 ([#250](https://github.com/readmeio/rdme/issues/250), [#266](https://github.com/readmeio/rdme/issues/266))
- chore(deps): bump actions/setup-node from 2.1.5 to (#336) ([c71e982](https://github.com/readmeio/rdme/commit/c71e982)), closes
- chore(deps): bump actions/setup-node from v1 to 2.2.0 ([#232](https://github.com/readmeio/rdme/issues/232), [#256](https://github.com/readmeio/rdme/issues/256), [#274](https://github.com/readmeio/rdme/issues/274), [#291](https://github.com/readmeio/rdme/issues/291), [#336](https://github.com/readmeio/rdme/issues/336))
- chore(deps): bump command-line-usage from 6.1.0 to 6.1.1 (#262) ([b531b96](https://github.com/readmeio/rdme/commit/b531b96)), closes [#262](https://github.com/readmeio/rdme/issues/262)
- chore(deps): bump config from 3.3.1 to 3.3.2 ([#249](https://github.com/readmeio/rdme/issues/249), [#263](https://github.com/readmeio/rdme/issues/263))
- chore(deps): bump gray-matter from 4.0.2 to 4.0.3 (#305) ([1ce24ea](https://github.com/readmeio/rdme/commit/1ce24ea)), closes [#305](https://github.com/readmeio/rdme/issues/305)
- chore(deps): bump hosted-git-info from 2.6.0 to 2.8.9 (#311) ([52e97bd](https://github.com/readmeio/rdme/commit/52e97bd)), closes [#311](https://github.com/readmeio/rdme/issues/311)
- chore(deps): bump node-fetch from 2.6.0 to 2.6.1 (#243) ([3446002](https://github.com/readmeio/rdme/commit/3446002)), closes [#243](https://github.com/readmeio/rdme/issues/243)
- chore(deps): bump node-notifier from 8.0.0 to 8.0.1 (#268) ([14b8bd5](https://github.com/readmeio/rdme/commit/14b8bd5)), closes [#268](https://github.com/readmeio/rdme/issues/268)
- chore(deps): bump oas from 3.5.6 to 13.0.4 ([#240](https://github.com/readmeio/rdme/issues/240), [#247](https://github.com/readmeio/rdme/issues/247), [#334](https://github.com/readmeio/rdme/issues/334))
- chore(deps): bump open from 7.1.0 to 8.2.1 ([#241](https://github.com/readmeio/rdme/issues/241), [#245](https://github.com/readmeio/rdme/issues/245), [#328](https://github.com/readmeio/rdme/issues/328))
- chore(deps): bump semver from 7.3.2 to 7.3.4 (#269) ([d7e52e5](https://github.com/readmeio/rdme/commit/d7e52e5)), closes [#269](https://github.com/readmeio/rdme/issues/269)
- chore(deps): update actions/checkout requirement to v2.3.2 (#231) ([0aa7704](https://github.com/readmeio/rdme/commit/0aa7704)), closes [#231](https://github.com/readmeio/rdme/issues/231)
- feat: add --recursive option to doc sync command (#313) ([96ea0d8](https://github.com/readmeio/rdme/commit/96ea0d8)), closes [#313](https://github.com/readmeio/rdme/issues/313) [#325](https://github.com/readmeio/rdme/issues/325) [#327](https://github.com/readmeio/rdme/issues/327)
- feat: lowercase filenames to match default slugs (#312) ([5503c04](https://github.com/readmeio/rdme/commit/5503c04)), closes [#312](https://github.com/readmeio/rdme/issues/312)
- docs: adding a license field to the package file ([e5c4768](https://github.com/readmeio/rdme/commit/e5c4768))
- docs: adding a pull request template ([d39fca1](https://github.com/readmeio/rdme/commit/d39fca1))
- fix: catch upload timeouts and return a better error message ([773692b](https://github.com/readmeio/rdme/commit/773692b))
- fix: change docs command to always update all valid docs (#338) ([792a2b2](https://github.com/readmeio/rdme/commit/792a2b2)), closes [#338](https://github.com/readmeio/rdme/issues/338)
- fix: validate files before uploading in swagger command (#332) ([670f9c4](https://github.com/readmeio/rdme/commit/670f9c4)), closes [#332](https://github.com/readmeio/rdme/issues/332)
- feat: dropping support for node 10, expanding coverage to node 14/16 (#325) ([052ed4f](https://github.com/readmeio/rdme/commit/052ed4f)), closes [#325](https://github.com/readmeio/rdme/issues/325)
- feat: rename swagger command to openapi and keep swagger as alias (#333) ([04e7f93](https://github.com/readmeio/rdme/commit/04e7f93)), closes [#333](https://github.com/readmeio/rdme/issues/333)
- style: update ASCII Owlbert (#330) ([a38ee76](https://github.com/readmeio/rdme/commit/a38ee76)), closes [#330](https://github.com/readmeio/rdme/issues/330)
- ci: setting up codeql (#230) ([8c275f5](https://github.com/readmeio/rdme/commit/8c275f5)), closes [#230](https://github.com/readmeio/rdme/issues/230)

## <small>3.8.2 (2020-07-27)</small>

- chore(deps-dev): bump @readme/eslint-config from 3.3.2 to 3.4.0 (#221) ([785f063](https://github.com/readmeio/rdme/commit/785f063)), closes [#221](https://github.com/readmeio/rdme/issues/221)
- chore(deps-dev): bump eslint from 7.4.0 to 7.5.0 (#223) ([eff8079](https://github.com/readmeio/rdme/commit/eff8079)), closes [#223](https://github.com/readmeio/rdme/issues/223)
- chore(deps): bump oas from 3.5.0 to 3.5.4 (#222) ([a660e6a](https://github.com/readmeio/rdme/commit/a660e6a)), closes [#222](https://github.com/readmeio/rdme/issues/222)
- chore(deps): bump oas from 3.5.4 to 3.5.6 (#225) ([81cfa81](https://github.com/readmeio/rdme/commit/81cfa81)), closes [#225](https://github.com/readmeio/rdme/issues/225)
- chore(deps): bump open from 7.0.4 to 7.1.0 (#224) ([72dd166](https://github.com/readmeio/rdme/commit/72dd166)), closes [#224](https://github.com/readmeio/rdme/issues/224)
- chore(deps): bump request-promise-native from 1.0.8 to 1.0.9 (#220) ([4e6ac30](https://github.com/readmeio/rdme/commit/4e6ac30)), closes [#220](https://github.com/readmeio/rdme/issues/220)

## <small>3.8.1 (2020-07-17)</small>

- chore(deps): bump lodash from 4.17.14 to 4.17.19 (#219) ([08d7a09](https://github.com/readmeio/rdme/commit/08d7a09)), closes [#219](https://github.com/readmeio/rdme/issues/219)

## 3.8.0 (2020-07-15)

- feat: overhauling error handling to support the new api error responses (#218) ([0a5e92b](https://github.com/readmeio/rdme/commit/0a5e92b)), closes [#218](https://github.com/readmeio/rdme/issues/218)
- chore(deps-dev): bump @readme/eslint-config from 3.3.0 to 3.3.2 (#213) ([d7f3fcb](https://github.com/readmeio/rdme/commit/d7f3fcb)), closes [#213](https://github.com/readmeio/rdme/issues/213)
- chore(deps-dev): bump eslint from 7.3.1 to 7.4.0 (#215) ([9a5f94b](https://github.com/readmeio/rdme/commit/9a5f94b)), closes [#215](https://github.com/readmeio/rdme/issues/215)
- chore(deps-dev): bump nock from 13.0.0 to 13.0.2 (#214) ([446b8ac](https://github.com/readmeio/rdme/commit/446b8ac)), closes [#214](https://github.com/readmeio/rdme/issues/214)
- chore(deps): bump enquirer from 2.3.5 to 2.3.6 (#217) ([634edea](https://github.com/readmeio/rdme/commit/634edea)), closes [#217](https://github.com/readmeio/rdme/issues/217)
- chore(deps): bump oas from 3.4.6 to 3.5.0 (#216) ([626f05a](https://github.com/readmeio/rdme/commit/626f05a)), closes [#216](https://github.com/readmeio/rdme/issues/216)

## <small>3.7.16 (2020-06-30)</small>

- fix: setting initial data for newVersion when creating a version (#212) ([0fb8ba8](https://github.com/readmeio/rdme/commit/0fb8ba8)), closes [#212](https://github.com/readmeio/rdme/issues/212)
- chore(deps-dev): bump @readme/eslint-config from 3.2.1 to 3.3.0 (#207) ([6fb98e2](https://github.com/readmeio/rdme/commit/6fb98e2)), closes [#207](https://github.com/readmeio/rdme/issues/207)
- chore(deps-dev): bump eslint from 7.2.0 to 7.3.1 (#209) ([6748068](https://github.com/readmeio/rdme/commit/6748068)), closes [#209](https://github.com/readmeio/rdme/issues/209)
- chore(deps-dev): bump jest from 26.0.1 to 26.1.0 (#208) ([f0149dc](https://github.com/readmeio/rdme/commit/f0149dc)), closes [#208](https://github.com/readmeio/rdme/issues/208)
- chore(deps-dev): bump nock from 12.0.3 to 13.0.0 (#211) ([0fb1564](https://github.com/readmeio/rdme/commit/0fb1564)), closes [#211](https://github.com/readmeio/rdme/issues/211)
- ci: updating the dependabot label and commit message formats ([984e239](https://github.com/readmeio/rdme/commit/984e239))
- build(deps-dev): bump @readme/eslint-config from 3.1.3 to 3.2.0 (#202) ([ce0a624](https://github.com/readmeio/rdme/commit/ce0a624)), closes [#202](https://github.com/readmeio/rdme/issues/202)
- build(deps-dev): bump @readme/eslint-config from 3.2.0 to 3.2.1 (#204) ([3f497a0](https://github.com/readmeio/rdme/commit/3f497a0)), closes [#204](https://github.com/readmeio/rdme/issues/204)
- build(deps-dev): bump eslint from 7.1.0 to 7.2.0 (#200) ([5608339](https://github.com/readmeio/rdme/commit/5608339)), closes [#200](https://github.com/readmeio/rdme/issues/200)
- build(deps): bump oas from 3.4.3 to 3.4.4 (#201) ([2eab99f](https://github.com/readmeio/rdme/commit/2eab99f)), closes [#201](https://github.com/readmeio/rdme/issues/201)
- build(deps): bump oas from 3.4.4 to 3.4.6 (#203) ([b4d6d31](https://github.com/readmeio/rdme/commit/b4d6d31)), closes [#203](https://github.com/readmeio/rdme/issues/203)

## <small>3.7.15 (2020-06-03)</small>

- build(deps-dev): bump @readme/eslint-config from 3.1.0 to 3.1.3 (#198) ([feab655](https://github.com/readmeio/rdme/commit/feab655)), closes [#198](https://github.com/readmeio/rdme/issues/198)
- build(deps): bump oas from 3.4.2 to 3.4.3 (#199) ([c2ba83a](https://github.com/readmeio/rdme/commit/c2ba83a)), closes [#199](https://github.com/readmeio/rdme/issues/199)
- ci: create Dependabot config file (#197) ([143d78d](https://github.com/readmeio/rdme/commit/143d78d)), closes [#197](https://github.com/readmeio/rdme/issues/197)
- ci: removing node 14 from tests for now ([ee7b294](https://github.com/readmeio/rdme/commit/ee7b294))
- ci: running tests against node 14 ([36ad006](https://github.com/readmeio/rdme/commit/36ad006))
- chore(deps-dev): upgrading eslint deps to the latest versions ([9a6cfbf](https://github.com/readmeio/rdme/commit/9a6cfbf))
- chore(deps): upgrading oas to the latest release ([6194f26](https://github.com/readmeio/rdme/commit/6194f26))

## <small>3.7.14 (2020-05-26)</small>

- chore(deps-dev): Bump @readme/eslint-config from 3.0.0 to 3.1.0 (#195) ([36382e8](https://github.com/readmeio/rdme/commit/36382e8)), closes [#195](https://github.com/readmeio/rdme/issues/195)
- chore(deps-dev): Bump eslint from 7.0.0 to 7.1.0 (#193) ([aaccb7e](https://github.com/readmeio/rdme/commit/aaccb7e)), closes [#193](https://github.com/readmeio/rdme/issues/193)
- chore(deps): [Security] Bump minimist from 1.2.0 to 1.2.5 (#192) ([5d1b877](https://github.com/readmeio/rdme/commit/5d1b877)), closes [#192](https://github.com/readmeio/rdme/issues/192)
- chore(deps): Bump oas from 3.4.0 to 3.4.1 (#194) ([e41364b](https://github.com/readmeio/rdme/commit/e41364b)), closes [#194](https://github.com/readmeio/rdme/issues/194)

## <small>3.7.13 (2020-05-18)</small>

- chore(deps-dev): Bump @readme/eslint-config from 2.0.4 to 2.0.6 (#183) ([efa1d23](https://github.com/readmeio/rdme/commit/efa1d23)), closes [#183](https://github.com/readmeio/rdme/issues/183)
- chore(deps-dev): Bump @readme/eslint-config from 2.0.6 to 2.1.0 (#185) ([c403ec1](https://github.com/readmeio/rdme/commit/c403ec1)), closes [#185](https://github.com/readmeio/rdme/issues/185)
- chore(deps-dev): Bump @readme/eslint-config from 2.1.0 to 2.2.0 (#187) ([9d0c974](https://github.com/readmeio/rdme/commit/9d0c974)), closes [#187](https://github.com/readmeio/rdme/issues/187)
- chore(deps-dev): Bump conventional-changelog-cli from 2.0.31 to 2.0.34 (#186) ([f586dcf](https://github.com/readmeio/rdme/commit/f586dcf)), closes [#186](https://github.com/readmeio/rdme/issues/186)
- chore(deps-dev): Bump jest from 25.4.0 to 25.5.4 (#182) ([50138d5](https://github.com/readmeio/rdme/commit/50138d5)), closes [#182](https://github.com/readmeio/rdme/issues/182)
- chore(deps-dev): Bump jest from 25.5.4 to 26.0.1 (#188) ([d142fbe](https://github.com/readmeio/rdme/commit/d142fbe)), closes [#188](https://github.com/readmeio/rdme/issues/188)
- chore(deps): Bump oas from 3.2.0 to 3.3.2 (#184) ([48ccb3b](https://github.com/readmeio/rdme/commit/48ccb3b)), closes [#184](https://github.com/readmeio/rdme/issues/184)
- chore(deps): Bump oas from 3.3.2 to 3.4.0 (#190) ([ea7e170](https://github.com/readmeio/rdme/commit/ea7e170)), closes [#190](https://github.com/readmeio/rdme/issues/190)
- chore(deps): Bump open from 7.0.3 to 7.0.4 (#189) ([9da4f7e](https://github.com/readmeio/rdme/commit/9da4f7e)), closes [#189](https://github.com/readmeio/rdme/issues/189)
- style: upgrading @readme/eslint-config and eslint to the latest (#191) ([432d9e0](https://github.com/readmeio/rdme/commit/432d9e0)), closes [#191](https://github.com/readmeio/rdme/issues/191)

## <small>3.7.12 (2020-04-27)</small>

- chore(deps-dev): Bump prettier from 2.0.4 to 2.0.5 (#181) ([a7c6267](https://github.com/readmeio/rdme/commit/a7c6267)), closes [#181](https://github.com/readmeio/rdme/issues/181)
- chore(deps): Bump oas from 3.1.9 to 3.2.0 (#180) ([d93a959](https://github.com/readmeio/rdme/commit/d93a959)), closes [#180](https://github.com/readmeio/rdme/issues/180)

## <small>3.7.11 (2020-04-20)</small>

- chore(deps-dev): Bump @readme/eslint-config from 2.0.3 to 2.0.4 (#177) ([e201154](https://github.com/readmeio/rdme/commit/e201154)), closes [#177](https://github.com/readmeio/rdme/issues/177)
- chore(deps-dev): Bump jest from 25.3.0 to 25.4.0 (#176) ([bdcc1fc](https://github.com/readmeio/rdme/commit/bdcc1fc)), closes [#176](https://github.com/readmeio/rdme/issues/176)
- chore(deps): Bump oas from 3.1.7 to 3.1.9 (#179) ([8168851](https://github.com/readmeio/rdme/commit/8168851)), closes [#179](https://github.com/readmeio/rdme/issues/179)
- chore(deps): Bump semver from 7.2.2 to 7.3.2 (#178) ([e6bd15d](https://github.com/readmeio/rdme/commit/e6bd15d)), closes [#178](https://github.com/readmeio/rdme/issues/178)

## <small>3.7.10 (2020-04-13)</small>

- chore(deps-dev): Bump @readme/eslint-config from 2.0.2 to 2.0.3 (#169) ([1bf8597](https://github.com/readmeio/rdme/commit/1bf8597)), closes [#169](https://github.com/readmeio/rdme/issues/169)
- chore(deps-dev): Bump jest from 25.2.4 to 25.2.7 (#168) ([09787ed](https://github.com/readmeio/rdme/commit/09787ed)), closes [#168](https://github.com/readmeio/rdme/issues/168)
- chore(deps-dev): Bump jest from 25.2.7 to 25.3.0 (#174) ([090ee8b](https://github.com/readmeio/rdme/commit/090ee8b)), closes [#174](https://github.com/readmeio/rdme/issues/174)
- chore(deps-dev): Bump prettier from 2.0.2 to 2.0.3 (#167) ([c5ab394](https://github.com/readmeio/rdme/commit/c5ab394)), closes [#167](https://github.com/readmeio/rdme/issues/167)
- chore(deps-dev): Bump prettier from 2.0.3 to 2.0.4 ([bac0fe6](https://github.com/readmeio/rdme/commit/bac0fe6))
- chore(deps): Bump enquirer from 2.3.2 to 2.3.5 (#175) ([164287a](https://github.com/readmeio/rdme/commit/164287a)), closes [#175](https://github.com/readmeio/rdme/issues/175)
- chore(deps): Bump oas from 3.1.5 to 3.1.6 (#170) ([11980d2](https://github.com/readmeio/rdme/commit/11980d2)), closes [#170](https://github.com/readmeio/rdme/issues/170)
- chore(deps): Bump oas from 3.1.6 to 3.1.7 (#171) ([ffbb758](https://github.com/readmeio/rdme/commit/ffbb758)), closes [#171](https://github.com/readmeio/rdme/issues/171)
- chore(deps): Bump semver from 7.1.3 to 7.2.2 (#173) ([71a0f8d](https://github.com/readmeio/rdme/commit/71a0f8d)), closes [#173](https://github.com/readmeio/rdme/issues/173)

## <small>3.7.9 (2020-03-30)</small>

- chore(deps-dev): Bump @readme/eslint-config from 1.15.0 to 2.0.0 (#158) ([3d32929](https://github.com/readmeio/rdme/commit/3d32929)), closes [#158](https://github.com/readmeio/rdme/issues/158)
- chore(deps-dev): Bump @readme/eslint-config from 2.0.0 to 2.0.2 (#162) ([b40d373](https://github.com/readmeio/rdme/commit/b40d373)), closes [#162](https://github.com/readmeio/rdme/issues/162)
- chore(deps-dev): Bump jest from 25.1.0 to 25.2.4 (#165) ([1da8386](https://github.com/readmeio/rdme/commit/1da8386)), closes [#165](https://github.com/readmeio/rdme/issues/165)
- chore(deps-dev): Bump nock from 12.0.2 to 12.0.3 (#159) ([f9d5946](https://github.com/readmeio/rdme/commit/f9d5946)), closes [#159](https://github.com/readmeio/rdme/issues/159)
- chore(deps-dev): Bump prettier from 2.0.1 to 2.0.2 (#164) ([847cf05](https://github.com/readmeio/rdme/commit/847cf05)), closes [#164](https://github.com/readmeio/rdme/issues/164)
- chore(deps): Bump config from 3.3.0 to 3.3.1 (#163) ([745b254](https://github.com/readmeio/rdme/commit/745b254)), closes [#163](https://github.com/readmeio/rdme/issues/163)
- chore(deps): Bump oas from 3.0.0 to 3.1.0 (#156) ([07ebc85](https://github.com/readmeio/rdme/commit/07ebc85)), closes [#156](https://github.com/readmeio/rdme/issues/156)
- chore(deps): Bump oas from 3.1.0 to 3.1.3 (#157) ([6b30186](https://github.com/readmeio/rdme/commit/6b30186)), closes [#157](https://github.com/readmeio/rdme/issues/157)
- chore(deps): Bump oas from 3.1.3 to 3.1.5 (#161) ([9691dc8](https://github.com/readmeio/rdme/commit/9691dc8)), closes [#161](https://github.com/readmeio/rdme/issues/161)
- docs: Fix link to ReadMe API docs (#160) ([f8c41b8](https://github.com/readmeio/rdme/commit/f8c41b8)), closes [#160](https://github.com/readmeio/rdme/issues/160)

## <small>3.7.8 (2020-03-16)</small>

- chore(deps-dev): Bump @readme/eslint-config from 1.14.0 to 1.15.0 (#153) ([55325bc](https://github.com/readmeio/rdme/commit/55325bc)), closes [#153](https://github.com/readmeio/rdme/issues/153)
- chore(deps): [Security] Bump acorn from 6.4.0 to 6.4.1 (#152) ([eda588c](https://github.com/readmeio/rdme/commit/eda588c)), closes [#152](https://github.com/readmeio/rdme/issues/152)
- chore(deps): Bump oas from 3.0.0 to 3.0.1 (#155) ([d656a89](https://github.com/readmeio/rdme/commit/d656a89)), closes [#155](https://github.com/readmeio/rdme/issues/155)
- chore(deps): Bump table-layout from 1.0.0 to 1.0.1 (#154) ([14827a8](https://github.com/readmeio/rdme/commit/14827a8)), closes [#154](https://github.com/readmeio/rdme/issues/154)

## <small>3.7.7 (2020-03-09)</small>

- chore: minor updates to .npmignore ([7ddc882](https://github.com/readmeio/rdme/commit/7ddc882))
- chore(deps): Bump oas from 2.1.1 to 3.0.0 (#151) ([a9f5a30](https://github.com/readmeio/rdme/commit/a9f5a30)), closes [#151](https://github.com/readmeio/rdme/issues/151)
- chore(deps): Bump open from 7.0.2 to 7.0.3 (#150) ([4d8e57e](https://github.com/readmeio/rdme/commit/4d8e57e)), closes [#150](https://github.com/readmeio/rdme/issues/150)

## <small>3.7.6 (2020-03-02)</small>

- chore(deps-dev): Bump @readme/eslint-config from 1.13.0 to 1.14.0 (#148) ([7068c39](https://github.com/readmeio/rdme/commit/7068c39)), closes [#148](https://github.com/readmeio/rdme/issues/148)
- chore(deps-dev): Bump nock from 12.0.1 to 12.0.2 (#149) ([4733eeb](https://github.com/readmeio/rdme/commit/4733eeb)), closes [#149](https://github.com/readmeio/rdme/issues/149)
- chore(deps): Bump config from 3.2.6 to 3.3.0 (#147) ([1cf5660](https://github.com/readmeio/rdme/commit/1cf5660)), closes [#147](https://github.com/readmeio/rdme/issues/147)
- chore(deps): Bump oas from 2.0.0 to 2.1.1 (#146) ([8aeb601](https://github.com/readmeio/rdme/commit/8aeb601)), closes [#146](https://github.com/readmeio/rdme/issues/146)

## <small>3.7.5 (2020-02-24)</small>

- chore(deps-dev): Bump @readme/eslint-config from 1.12.0 to 1.13.0 (#142) ([2845529](https://github.com/readmeio/rdme/commit/2845529)), closes [#142](https://github.com/readmeio/rdme/issues/142)
- chore(deps-dev): Bump nock from 12.0.0 to 12.0.1 (#144) ([8d649c2](https://github.com/readmeio/rdme/commit/8d649c2)), closes [#144](https://github.com/readmeio/rdme/issues/144)
- chore(deps): Bump config from 3.2.4 to 3.2.6 (#145) ([9b49542](https://github.com/readmeio/rdme/commit/9b49542)), closes [#145](https://github.com/readmeio/rdme/issues/145)
- chore(deps): Bump oas from 1.5.2 to 2.0.0 (#143) ([e04cf2f](https://github.com/readmeio/rdme/commit/e04cf2f)), closes [#143](https://github.com/readmeio/rdme/issues/143)

## <small>3.7.4 (2020-02-17)</small>

- chore(deps-dev): Bump nock from 11.8.2 to 12.0.0 (#140) ([7a819ed](https://github.com/readmeio/rdme/commit/7a819ed)), closes [#140](https://github.com/readmeio/rdme/issues/140)
- chore(deps): Bump configstore from 5.0.0 to 5.0.1 (#139) ([7a79c35](https://github.com/readmeio/rdme/commit/7a79c35)), closes [#139](https://github.com/readmeio/rdme/issues/139)
- chore(deps): Bump request from 2.88.0 to 2.88.2 (#141) ([ae93eff](https://github.com/readmeio/rdme/commit/ae93eff)), closes [#141](https://github.com/readmeio/rdme/issues/141)
- chore(deps): Bump semver from 7.1.2 to 7.1.3 (#138) ([949f0d3](https://github.com/readmeio/rdme/commit/949f0d3)), closes [#138](https://github.com/readmeio/rdme/issues/138)

## <small>3.7.3 (2020-02-12)</small>

- chore(deps-dev): Bump @readme/eslint-config from 1.11.0 to 1.12.0 (#137) ([686fb19](https://github.com/readmeio/rdme/commit/686fb19)), closes [#137](https://github.com/readmeio/rdme/issues/137)
- chore(deps-dev): Bump nock from 11.7.2 to 11.8.2 (#136) ([bb412be](https://github.com/readmeio/rdme/commit/bb412be)), closes [#136](https://github.com/readmeio/rdme/issues/136)
- chore(deps): Bump oas from 1.5.1 to 1.5.2 (#135) ([eadcfa9](https://github.com/readmeio/rdme/commit/eadcfa9)), closes [#135](https://github.com/readmeio/rdme/issues/135)

## <small>3.7.2 (2020-02-09)</small>

- chore(deps-dev): Bump @readme/eslint-config from 1.10.0 to 1.11.0 (#134) ([83a444c](https://github.com/readmeio/rdme/commit/83a444c)), closes [#134](https://github.com/readmeio/rdme/issues/134)
- chore(deps): Bump oas from 1.4.0 to 1.5.1 (#131) ([5aefd47](https://github.com/readmeio/rdme/commit/5aefd47)), closes [#131](https://github.com/readmeio/rdme/issues/131)
- chore(deps): Bump open from 7.0.0 to 7.0.2 (#133) ([0980f35](https://github.com/readmeio/rdme/commit/0980f35)), closes [#133](https://github.com/readmeio/rdme/issues/133)
- chore(deps): Bump semver from 7.1.1 to 7.1.2 (#132) ([2df2c72](https://github.com/readmeio/rdme/commit/2df2c72)), closes [#132](https://github.com/readmeio/rdme/issues/132)

## <small>3.7.1 (2020-01-27)</small>

- chore(deps-dev): upgrading jest to v25 (#129) ([62ecd56](https://github.com/readmeio/rdme/commit/62ecd56)), closes [#129](https://github.com/readmeio/rdme/issues/129)
- chore(deps): Bump oas from 1.3.0 to 1.4.0 (#130) ([7433e6b](https://github.com/readmeio/rdme/commit/7433e6b)), closes [#130](https://github.com/readmeio/rdme/issues/130)

## 3.7.0 (2020-01-21)

- chore(deps-dev): Bump @readme/eslint-config from 1.8.1 to 1.9.0 (#120) ([be0740d](https://github.com/readmeio/rdme/commit/be0740d)), closes [#120](https://github.com/readmeio/rdme/issues/120)
- chore(deps-dev): Bump @readme/eslint-config from 1.9.0 to 1.9.1 (#121) ([dc6b3fd](https://github.com/readmeio/rdme/commit/dc6b3fd)), closes [#121](https://github.com/readmeio/rdme/issues/121)
- chore(deps-dev): Bump @readme/eslint-config from 1.9.1 to 1.10.0 (#126) ([5d902e6](https://github.com/readmeio/rdme/commit/5d902e6)), closes [#126](https://github.com/readmeio/rdme/issues/126)
- chore(deps-dev): Bump nock from 11.7.0 to 11.7.1 (#119) ([d263188](https://github.com/readmeio/rdme/commit/d263188)), closes [#119](https://github.com/readmeio/rdme/issues/119)
- chore(deps-dev): Bump nock from 11.7.1 to 11.7.2 (#123) ([2b59608](https://github.com/readmeio/rdme/commit/2b59608)), closes [#123](https://github.com/readmeio/rdme/issues/123)
- chore(deps): Bump oas from 1.1.0 to 1.2.0 (#122) ([4d708a0](https://github.com/readmeio/rdme/commit/4d708a0)), closes [#122](https://github.com/readmeio/rdme/issues/122)
- chore(deps): Bump oas from 1.2.0 to 1.3.0 (#127) ([ab854de](https://github.com/readmeio/rdme/commit/ab854de)), closes [#127](https://github.com/readmeio/rdme/issues/127)
- feat: drop support for node 8 (#124) ([ca7f6b3](https://github.com/readmeio/rdme/commit/ca7f6b3)), closes [#124](https://github.com/readmeio/rdme/issues/124)

## <small>3.6.2 (2019-12-30)</small>

- chore(deps): [Security] Bump handlebars from 4.1.2 to 4.5.3 (#118) ([62d4b22](https://github.com/readmeio/rdme/commit/62d4b22)), closes [#118](https://github.com/readmeio/rdme/issues/118)
- docs: cleaning up the changelog a bit ([2b2317f](https://github.com/readmeio/rdme/commit/2b2317f))

## <small>3.6.1 (2019-12-23)</small>

- fix: Fix booleans (#117) ([77091c6](https://github.com/readmeio/rdme/commit/77091c6)), closes [#117](https://github.com/readmeio/rdme/issues/117)
- chore(deps-dev): Bump @readme/eslint-config from 1.8.0 to 1.8.1 (#116) ([e433624](https://github.com/readmeio/rdme/commit/e433624)), closes [#116](https://github.com/readmeio/rdme/issues/116)
- chore(deps): Bump oas from 1.0.2 to 1.1.0 (#115) ([00837ac](https://github.com/readmeio/rdme/commit/00837ac)), closes [#115](https://github.com/readmeio/rdme/issues/115)
- chore(deps): Bump semver from 7.0.0 to 7.1.1 (#114) ([6923511](https://github.com/readmeio/rdme/commit/6923511)), closes [#114](https://github.com/readmeio/rdme/issues/114)
- chore(deps-dev): Bump eslint from 6.7.2 to 6.8.0 (#113) ([e920ee8](https://github.com/readmeio/rdme/commit/e920ee8)), closes [#113](https://github.com/readmeio/rdme/issues/113)

## 3.6.0 (2019-12-16)

- docs: creating a changelog (#112) ([e1b4203](https://github.com/readmeio/rdme/commit/e1b4203)), closes [#112](https://github.com/readmeio/rdme/issues/112)
- chore: adding a github action ci shield to the readme ([19d78e4](https://github.com/readmeio/rdme/commit/19d78e4))
- chore: alphabetizing scripts in the package file ([5a6de1c](https://github.com/readmeio/rdme/commit/5a6de1c))
- chore(deps-dev): Bump @readme/eslint-config from 1.3.1 to 1.7.0 (#107) ([1a3f773](https://github.com/readmeio/rdme/commit/1a3f773)), closes [#107](https://github.com/readmeio/rdme/issues/107)
- chore(deps): Bump command-line-usage from 6.0.2 to 6.1.0 (#98) ([3756135](https://github.com/readmeio/rdme/commit/3756135)), closes [#98](https://github.com/readmeio/rdme/issues/98)
- chore(deps-dev): Bump eslint from 6.6.0 to 6.7.1 (#104) ([26c2d5c](https://github.com/readmeio/rdme/commit/26c2d5c)), closes [#104](https://github.com/readmeio/rdme/issues/104)
- chore(deps-dev): Bump eslint from 6.7.1 to 6.7.2 (#106) ([a3ef903](https://github.com/readmeio/rdme/commit/a3ef903)), closes [#106](https://github.com/readmeio/rdme/issues/106)
- chore(deps-dev): Bump eslint-plugin-jest from 23.0.4 to 23.1.1 (#105) ([819f6e8](https://github.com/readmeio/rdme/commit/819f6e8)), closes [#105](https://github.com/readmeio/rdme/issues/105)
- chore(deps-dev): Bump nock from 11.4.0 to 11.7.0 (#97) ([2c4c4cb](https://github.com/readmeio/rdme/commit/2c4c4cb)), closes [#97](https://github.com/readmeio/rdme/issues/97)
- chore(deps): Bump oas from 0.8.18 to 1.0.1 (#102) ([d766f11](https://github.com/readmeio/rdme/commit/d766f11)), closes [#102](https://github.com/readmeio/rdme/issues/102)
- chore(deps-dev): Bump prettier from 1.18.0 to 1.19.1 (#99) ([1901244](https://github.com/readmeio/rdme/commit/1901244)), closes [#99](https://github.com/readmeio/rdme/issues/99)
- chore(deps-dev): loading @readme/eslint-config and resolving issues (#103) ([26a1441](https://github.com/readmeio/rdme/commit/26a1441)), closes [#103](https://github.com/readmeio/rdme/issues/103)
- chore: removing circleci integration ([61f6677](https://github.com/readmeio/rdme/commit/61f6677))
- chore(deps-dev): Bump @readme/eslint-config from 1.7.0 to 1.8.0 (#110) ([c1d245f](https://github.com/readmeio/rdme/commit/c1d245f)), closes [#110](https://github.com/readmeio/rdme/issues/110)
- chore(deps): Bump config from 3.2.3 to 3.2.4 (#93) ([74e1578](https://github.com/readmeio/rdme/commit/74e1578)), closes [#93](https://github.com/readmeio/rdme/issues/93)
- chore(deps): Bump oas from 1.0.1 to 1.0.2 (#109) ([63a02dc](https://github.com/readmeio/rdme/commit/63a02dc)), closes [#109](https://github.com/readmeio/rdme/issues/109)
- chore(deps): Bump open from 6.4.0 to 7.0.0 (#92) ([deceeba](https://github.com/readmeio/rdme/commit/deceeba)), closes [#92](https://github.com/readmeio/rdme/issues/92)
- chore(deps): Bump request-promise-native from 1.0.7 to 1.0.8 (#100) ([fd3612e](https://github.com/readmeio/rdme/commit/fd3612e)), closes [#100](https://github.com/readmeio/rdme/issues/100)
- chore(deps): Bump semver from 6.3.0 to 7.0.0 (#111) ([9aec05a](https://github.com/readmeio/rdme/commit/9aec05a)), closes [#111](https://github.com/readmeio/rdme/issues/111)
- feat: github actions for ci builds ([cf446ee](https://github.com/readmeio/rdme/commit/cf446ee))
- chore(deps-dev): Bump eslint from 6.5.1 to 6.6.0 (#95) ([3a73153](https://github.com/readmeio/rdme/commit/3a73153)), closes [#95](https://github.com/readmeio/rdme/issues/95)
- chore(deps-dev): Bump eslint-config-prettier from 6.4.0 to 6.5.0 (#94) ([ee92f31](https://github.com/readmeio/rdme/commit/ee92f31)), closes [#94](https://github.com/readmeio/rdme/issues/94)

## 3.5.0 (2019-10-16)

- feat: Behavioral updates to API spec uploads and updates. ([f3a24fc](https://github.com/readmeio/rdme/commit/f3a24fc))

## <small>3.4.9 (2019-10-14)</small>

- chore(deps): Bump config from 3.2.2 to 3.2.3 (#86) ([f62750d](https://github.com/readmeio/rdme/commit/f62750d)), closes [#86](https://github.com/readmeio/rdme/issues/86)
- chore(deps-dev): Bump eslint from 6.5.0 to 6.5.1 (#88) ([fde111e](https://github.com/readmeio/rdme/commit/fde111e)), closes [#88](https://github.com/readmeio/rdme/issues/88)
- chore(deps-dev): Bump eslint-config-prettier from 6.3.0 to 6.4.0 (#87) ([4cb93f0](https://github.com/readmeio/rdme/commit/4cb93f0)), closes [#87](https://github.com/readmeio/rdme/issues/87)
- chore(deps-dev): Bump nock from 11.3.5 to 11.4.0 (#91) ([7b807ef](https://github.com/readmeio/rdme/commit/7b807ef)), closes [#91](https://github.com/readmeio/rdme/issues/91)
- chore(deps): Bump oas from 0.8.17 to 0.8.18 (#90) ([16f3685](https://github.com/readmeio/rdme/commit/16f3685)), closes [#90](https://github.com/readmeio/rdme/issues/90)

## <small>3.4.8 (2019-09-30)</small>

- chore(deps): Bump colors from 1.3.3 to 1.4.0 ([49d4293](https://github.com/readmeio/rdme/commit/49d4293))
- chore(deps): Bump enquirer from 2.3.1 to 2.3.2 (#81) ([ea1f7bb](https://github.com/readmeio/rdme/commit/ea1f7bb)), closes [#81](https://github.com/readmeio/rdme/issues/81)
- chore(deps-dev): Bump eslint from 6.3.0 to 6.5.0 ([5bda864](https://github.com/readmeio/rdme/commit/5bda864))
- chore(deps-dev): Bump eslint-config-prettier from 6.2.0 to 6.3.0 (#74) ([76b9230](https://github.com/readmeio/rdme/commit/76b9230)), closes [#74](https://github.com/readmeio/rdme/issues/74)
- chore(deps-dev): Bump nock from 11.3.3 to 11.3.5 ([b52457a](https://github.com/readmeio/rdme/commit/b52457a))

## <small>3.4.7 (2019-09-17)</small>

- fix: Fix semver validation (#78) ([a6c3e83](https://github.com/readmeio/rdme/commit/a6c3e83)), closes [#78](https://github.com/readmeio/rdme/issues/78)

## <small>3.4.6 (2019-09-10)</small>

- chore(deps-dev): Updating the oas dependency. ([4977412](https://github.com/readmeio/rdme/commit/4977412))
- chore: Adding .DS_Store to npmignore ([a59d867](https://github.com/readmeio/rdme/commit/a59d867))

## <small>3.4.5 (2019-09-10)</small>

- chore(deps): Replacing the opn module with open since it was renamed. (#72) ([8bde210](https://github.com/readmeio/rdme/commit/8bde210)), closes [#72](https://github.com/readmeio/rdme/issues/72)
- chore(deps-dev): Bump nock from 10.0.6 to 11.3.3 (#71) ([f280035](https://github.com/readmeio/rdme/commit/f280035)), closes [#71](https://github.com/readmeio/rdme/issues/71)
- chore(deps-dev): Bump eslint-config-prettier from 6.1.0 to 6.2.0 (#70) ([a98f32c](https://github.com/readmeio/rdme/commit/a98f32c)), closes [#70](https://github.com/readmeio/rdme/issues/70)
- chore(deps-dev): Bump eslint-config-prettier from 6.0.0 to 6.1.0 (#63) ([5a66307](https://github.com/readmeio/rdme/commit/5a66307)), closes [#63](https://github.com/readmeio/rdme/issues/63)
- chore(deps): Bump oas from 0.8.15 to 0.8.16 (#64) ([28384a7](https://github.com/readmeio/rdme/commit/28384a7)), closes [#64](https://github.com/readmeio/rdme/issues/64)
- chore(deps-dev): Bump eslint from 6.2.0 to 6.3.0 (#68) ([a115f8b](https://github.com/readmeio/rdme/commit/a115f8b)), closes [#68](https://github.com/readmeio/rdme/issues/68)

## <small>3.4.4 (2019-08-28)</small>

- fix: Properly report OAS validation errors (#67) ([c59f038](https://github.com/readmeio/rdme/commit/c59f038)), closes [#67](https://github.com/readmeio/rdme/issues/67)

## <small>3.4.3 (2019-08-27)</small>

- fix: Check if command is 'oas' before throwing error (#62) ([78f346b](https://github.com/readmeio/rdme/commit/78f346b)), closes [#62](https://github.com/readmeio/rdme/issues/62)
- chore(deps-dev): [Security] Bump eslint-utils from 1.4.0 to 1.4.2 (#66) ([7c74f66](https://github.com/readmeio/rdme/commit/7c74f66)), closes [#66](https://github.com/readmeio/rdme/issues/66)
- chore(deps-dev): Bump jest from 24.8.0 to 24.9.0 (#61) ([e16a7e4](https://github.com/readmeio/rdme/commit/e16a7e4)), closes [#61](https://github.com/readmeio/rdme/issues/61)
- chore(deps-dev): Bump eslint from 5.16.0 to 6.2.0 (#60) ([446e305](https://github.com/readmeio/rdme/commit/446e305)), closes [#60](https://github.com/readmeio/rdme/issues/60)
- chore(deps-dev): Bump eslint-config-airbnb-base from 13.2.0 to 14.0.0 (#59) ([4c3bf3f](https://github.com/readmeio/rdme/commit/4c3bf3f)), closes [#59](https://github.com/readmeio/rdme/issues/59)
- chore: petstore.yaml should not have been committed into master. ([bf9d477](https://github.com/readmeio/rdme/commit/bf9d477))

## <small>3.4.2 (2019-08-08)</small>

- feat: Add x-readme-source header (#58) ([3084bcf](https://github.com/readmeio/rdme/commit/3084bcf)), closes [#58](https://github.com/readmeio/rdme/issues/58)

## <small>3.4.1 (2019-08-08)</small>

- docs: Cleaning up some authentication docs in the readme. ([c75e117](https://github.com/readmeio/rdme/commit/c75e117))
- fix: Version flags (#57) ([e62d55c](https://github.com/readmeio/rdme/commit/e62d55c)), closes [#57](https://github.com/readmeio/rdme/issues/57)

## 3.4.0 (2019-08-05)

- feat: Adding a new `logout` command. ([fa8c355](https://github.com/readmeio/rdme/commit/fa8c355))
- feat: Adding a new `whoami` command. ([1e68955](https://github.com/readmeio/rdme/commit/1e68955))
- docs: Clarifying some of the `help` internals with better property names. ([842f521](https://github.com/readmeio/rdme/commit/842f521))
- refactor: Cleaning up the flow for logging out when not authenticated. ([1be9d86](https://github.com/readmeio/rdme/commit/1be9d86))
- test: Making our unit test descriptions a bit more consistent. ([e16b590](https://github.com/readmeio/rdme/commit/e16b590))

## 3.3.0 (2019-08-02)

- feat: Quality of life improvements. (#49) ([5213eba](https://github.com/readmeio/rdme/pull/49))

## 3.2.0 (2019-07-22)

- 3.2.0 ([33d4cc1](https://github.com/readmeio/rdme/commit/33d4cc1))
- Added error handler to getswaggerversion method ([63bb587](https://github.com/readmeio/rdme/commit/63bb587))
- Added error handling to version requests ([b1fa308](https://github.com/readmeio/rdme/commit/b1fa308))
- added getbyid ([dbb8977](https://github.com/readmeio/rdme/commit/dbb8977))
- Bulk Unit Testing: ([25db007](https://github.com/readmeio/rdme/commit/25db007))
- Bump config from 3.1.0 to 3.2.0 ([277bec8](https://github.com/readmeio/rdme/commit/277bec8))
- Bump config from 3.2.0 to 3.2.1 ([43a158b](https://github.com/readmeio/rdme/commit/43a158b))
- Bump config from 3.2.1 to 3.2.2 ([b486847](https://github.com/readmeio/rdme/commit/b486847))
- Bump enquirer from 2.3.0 to 2.3.1 ([0af9349](https://github.com/readmeio/rdme/commit/0af9349))
- Bump eslint-config-airbnb-base from 13.1.0 to 13.2.0 ([1b86ae0](https://github.com/readmeio/rdme/commit/1b86ae0))
- Bump eslint-plugin-import from 2.18.0 to 2.18.1 ([ac89290](https://github.com/readmeio/rdme/commit/ac89290))
- Bump eslint-plugin-import from 2.18.1 to 2.18.2 ([537dd40](https://github.com/readmeio/rdme/commit/537dd40))
- Bump lodash from 4.17.11 to 4.17.14 ([83c89a5](https://github.com/readmeio/rdme/commit/83c89a5))
- changed header key ([b34abe0](https://github.com/readmeio/rdme/commit/b34abe0))
- CLI functionality for rdme version CRUD ([c786949](https://github.com/readmeio/rdme/commit/c786949))
- CLI updates for version API. WIP ([210c6a9](https://github.com/readmeio/rdme/commit/210c6a9))
- CLI Versioning WIP: ([8f8fe3e](https://github.com/readmeio/rdme/commit/8f8fe3e))
- Completed swagger file testing ([ce79af3](https://github.com/readmeio/rdme/commit/ce79af3))
- Feature complete. Prompt interaction, leverage version API ([2c03217](https://github.com/readmeio/rdme/commit/2c03217))
- Fix review comments: ([f112ea1](https://github.com/readmeio/rdme/commit/f112ea1))
- Fixed ref ([383feb5](https://github.com/readmeio/rdme/commit/383feb5))
- Migrated versionId into main version command, cleaned error handling, fixed fork parseint ([a379ba7](https://github.com/readmeio/rdme/commit/a379ba7))
- Minor fixes: ([7a969e8](https://github.com/readmeio/rdme/commit/7a969e8))
- Modified project readme complete ([17ddfbd](https://github.com/readmeio/rdme/commit/17ddfbd))
- Modified Request: Data streams + JSON do not play well together ([24cbb97](https://github.com/readmeio/rdme/commit/24cbb97))
- Modified swagger implementation for cli v non cli usage ([07454fa](https://github.com/readmeio/rdme/commit/07454fa))
- modified to deal with swagger id ([5b101d3](https://github.com/readmeio/rdme/commit/5b101d3))
- parse int fix for cli args ([d5997b9](https://github.com/readmeio/rdme/commit/d5997b9))
- Prettier clean ([b2a7c05](https://github.com/readmeio/rdme/commit/b2a7c05))
- prompt tests complete ([88d3f8c](https://github.com/readmeio/rdme/commit/88d3f8c))
- readme WIP ([acd3443](https://github.com/readmeio/rdme/commit/acd3443))
- removed depedency on get versions request for update function ([5df0bb8](https://github.com/readmeio/rdme/commit/5df0bb8))
- Removed unnecessary conditional block ([996a4c1](https://github.com/readmeio/rdme/commit/996a4c1))
- removed unnecessary eslint disabled lines ([b17af48](https://github.com/readmeio/rdme/commit/b17af48))
- Test work ([c3a5331](https://github.com/readmeio/rdme/commit/c3a5331))
- wip testing for enquirer ([332c9a4](https://github.com/readmeio/rdme/commit/332c9a4))

## 3.1.0 (2019-06-28)

- 3.1.0 ([653a626](https://github.com/readmeio/rdme/commit/653a626))
- Add some whitespace around command output from swagger ([9f447fa](https://github.com/readmeio/rdme/commit/9f447fa))
- Bump configstore from 4.0.0 to 5.0.0 ([25f4d62](https://github.com/readmeio/rdme/commit/25f4d62))
- Bump eslint from 4.19.1 to 5.16.0 ([3ae4c0d](https://github.com/readmeio/rdme/commit/3ae4c0d))
- Bump eslint-config-airbnb-base from 12.1.0 to 13.1.0 ([2673312](https://github.com/readmeio/rdme/commit/2673312))
- Bump eslint-config-prettier from 4.3.0 to 5.0.0 ([d4d6a36](https://github.com/readmeio/rdme/commit/d4d6a36))
- Bump eslint-config-prettier from 5.0.0 to 6.0.0 ([8075266](https://github.com/readmeio/rdme/commit/8075266))
- Bump eslint-plugin-import from 2.17.3 to 2.18.0 ([31358a7](https://github.com/readmeio/rdme/commit/31358a7))
- Bump gray-matter from 4.0.1 to 4.0.2 ([1eb8f1b](https://github.com/readmeio/rdme/commit/1eb8f1b))
- Bump nock from 9.2.3 to 10.0.6 ([dabe324](https://github.com/readmeio/rdme/commit/dabe324))
- Bump opn from 5.5.0 to 6.0.0 ([8627207](https://github.com/readmeio/rdme/commit/8627207))
- Bump prettier from 1.12.1 to 1.18.0 ([009ecd0](https://github.com/readmeio/rdme/commit/009ecd0))
- Bump request-promise-native from 1.0.5 to 1.0.7 ([6c176ef](https://github.com/readmeio/rdme/commit/6c176ef))
- Changed Post/Put swagger endpoints, updated console message and tests ([5c878df](https://github.com/readmeio/rdme/commit/5c878df))
- copy edit ([87f1146](https://github.com/readmeio/rdme/commit/87f1146))
- Fix prettier ([e1af036](https://github.com/readmeio/rdme/commit/e1af036))
- If an OAS is not supplied, attempt to discover one in the root dir. ([40354c2](https://github.com/readmeio/rdme/commit/40354c2))
- Prettier ([c208328](https://github.com/readmeio/rdme/commit/c208328))
- removed error handling ([47fbfa8](https://github.com/readmeio/rdme/commit/47fbfa8))
- Removing some unnecessary invalid key error handling. ([8425083](https://github.com/readmeio/rdme/commit/8425083))
- Update lib/swagger.js ([bda7316](https://github.com/readmeio/rdme/commit/bda7316))
- Updated formdata key for request payload and key for result endpoint ref ([a62202c](https://github.com/readmeio/rdme/commit/a62202c))
- updated response message from cli ([81ca22c](https://github.com/readmeio/rdme/commit/81ca22c))
- updated style per prettier package ([bddfe73](https://github.com/readmeio/rdme/commit/bddfe73))
- Updating the branch with the latest master. ([4a3a5b8](https://github.com/readmeio/rdme/commit/4a3a5b8))
- Updating the error message that appears when we can't find an OAS. ([33d6f9d](https://github.com/readmeio/rdme/commit/33d6f9d))
- Whoops... my local prettier was out of date ([c03d284](https://github.com/readmeio/rdme/commit/c03d284))

## <small>3.0.2 (2019-06-06)</small>

- [Security] Bump extend from 3.0.1 to 3.0.2 ([dd85ff7](https://github.com/readmeio/rdme/commit/dd85ff7))
- 3.0.2 ([80b1d39](https://github.com/readmeio/rdme/commit/80b1d39))
- Better error messages ([f55f5a6](https://github.com/readmeio/rdme/commit/f55f5a6))
- Bump colors from 1.1.2 to 1.3.3 ([c03c0fe](https://github.com/readmeio/rdme/commit/c03c0fe))
- Bump config from 1.30.0 to 3.1.0 ([161d1d5](https://github.com/readmeio/rdme/commit/161d1d5))
- Bump eslint-config-prettier from 2.9.0 to 4.3.0 ([d08cb15](https://github.com/readmeio/rdme/commit/d08cb15))
- Bump eslint-plugin-import from 2.11.0 to 2.17.3 ([d83d345](https://github.com/readmeio/rdme/commit/d83d345))
- Bump jest from 24.7.1 to 24.8.0 ([bc88c6d](https://github.com/readmeio/rdme/commit/bc88c6d))
- Fix build ([0dcf4f7](https://github.com/readmeio/rdme/commit/0dcf4f7))
- Fix vulnerabilities ([d91ef8b](https://github.com/readmeio/rdme/commit/d91ef8b))
- Update package-lock ([49b4b50](https://github.com/readmeio/rdme/commit/49b4b50))

## 3.0.0 (2019-02-15)

- 3.0.0 ([0461b3a](https://github.com/readmeio/rdme/commit/0461b3a))
- Return with proper exit code on unsuccessful swagger upload ([f410c7c](https://github.com/readmeio/rdme/commit/f410c7c))

## <small>2.2.3 (2019-02-11)</small>

- 2.2.3 ([3afc5f4](https://github.com/readmeio/rdme/commit/3afc5f4))
- Add message when a doc hasn't been updated ([d0d8e9c](https://github.com/readmeio/rdme/commit/d0d8e9c))

## <small>2.2.2 (2018-10-08)</small>

- 2.2.2 ([bb3a75b](https://github.com/readmeio/rdme/commit/bb3a75b))
- Fix `rdme --help` ([6f02cc1](https://github.com/readmeio/rdme/commit/6f02cc1))
- Fix `rdme --version` ([882dc66](https://github.com/readmeio/rdme/commit/882dc66))

## <small>2.2.1 (2018-10-08)</small>

- 2.2.1 ([cffb509](https://github.com/readmeio/rdme/commit/cffb509))
- Add npmignore to reduce module size ([57b81fc](https://github.com/readmeio/rdme/commit/57b81fc))

## 2.2.0 (2018-10-08)

- 2.2.0 ([5698058](https://github.com/readmeio/rdme/commit/5698058))
- Add `rdme login` command ([de88b5e](https://github.com/readmeio/rdme/commit/de88b5e))
- Add `rdme open` command to open the current logged in project ([c00f52d](https://github.com/readmeio/rdme/commit/c00f52d))
- Add some coverage skips for code paths only run in the real cli ([65fde12](https://github.com/readmeio/rdme/commit/65fde12))
- Add some docs to the readme for login and open ([430125f](https://github.com/readmeio/rdme/commit/430125f))
- Add support for 2fa login using --2fa ([1baeec9](https://github.com/readmeio/rdme/commit/1baeec9))
- Ask user for project during login ([495e96a](https://github.com/readmeio/rdme/commit/495e96a))
- Attempt to fix tests on CI ([012381a](https://github.com/readmeio/rdme/commit/012381a))
- Bump packages as per `npm audit` ([234bb18](https://github.com/readmeio/rdme/commit/234bb18))
- Changes requested from Marc ([c850d6b](https://github.com/readmeio/rdme/commit/c850d6b))
- Fetch api key from stored config if set ([8b81dac](https://github.com/readmeio/rdme/commit/8b81dac))
- Prettier ([da1ba62](https://github.com/readmeio/rdme/commit/da1ba62))
- Prettier ([8927368](https://github.com/readmeio/rdme/commit/8927368))
- Prettier ([64df251](https://github.com/readmeio/rdme/commit/64df251))
- Prettier ([64153ba](https://github.com/readmeio/rdme/commit/64153ba))

## 2.1.0 (2018-07-24)

- 2.1.0 ([c81d603](https://github.com/readmeio/rdme/commit/c81d603))
- Add docs for docs:edit command ([896663c](https://github.com/readmeio/rdme/commit/896663c))
- Added docs:edit command and support for subcommands ([36b2059](https://github.com/readmeio/rdme/commit/36b2059))
- Making sure `rdme` on it's own produces the help output ([10ab760](https://github.com/readmeio/rdme/commit/10ab760))
- Prettier ([db80802](https://github.com/readmeio/rdme/commit/db80802))
- Run tests against node8 and node10 on circle ([0666d56](https://github.com/readmeio/rdme/commit/0666d56))

## <small>2.0.4 (2018-05-17)</small>

- 2.0.3 ([06c4218](https://github.com/readmeio/rdme/commit/06c4218))
- 2.0.4 ([410b3b6](https://github.com/readmeio/rdme/commit/410b3b6))
- Fix --version command ([39f3882](https://github.com/readmeio/rdme/commit/39f3882))

## <small>2.0.2 (2018-05-10)</small>

- 2.0.2 ([0df4bbf](https://github.com/readmeio/rdme/commit/0df4bbf))
- By default `config` always includes `development.json` into the config if no NODE_ENV is set ([412f44f](https://github.com/readmeio/rdme/commit/412f44f))

## <small>2.0.1 (2018-05-10)</small>

- 2.0.1 ([f3e1223](https://github.com/readmeio/rdme/commit/f3e1223))
- Fix issue with loading `config` from a node_module ([633b64b](https://github.com/readmeio/rdme/commit/633b64b))

## 2.0.0 (2018-05-09)

- 2.0.0 ([0bc12e1](https://github.com/readmeio/rdme/commit/0bc12e1))
- Add `rdme --version/--help` commands ([5c40ec6](https://github.com/readmeio/rdme/commit/5c40ec6))
- Add better error checking to swagger command ([757873c](https://github.com/readmeio/rdme/commit/757873c))
- Add circleci badge to readme ([2901105](https://github.com/readmeio/rdme/commit/2901105))
- Add circleci config ([3ab0faf](https://github.com/readmeio/rdme/commit/3ab0faf))
- Add code to make sure only docs that have changed are sent over the API ([a441b22](https://github.com/readmeio/rdme/commit/a441b22))
- Add codeclimate reporter id ([ade0186](https://github.com/readmeio/rdme/commit/ade0186))
- Add docs for `rdme docs` command ([5bb0753](https://github.com/readmeio/rdme/commit/5bb0753))
- Add eslint, prettier, editorconfig. Tidy up style ([fb85540](https://github.com/readmeio/rdme/commit/fb85540))
- Add initial implementation of docs syncing to rdme! ([d4e312d](https://github.com/readmeio/rdme/commit/d4e312d))
- Create proxy command `rdme oas` to https://www.npmjs.com/package/oas ([1366735](https://github.com/readmeio/rdme/commit/1366735))
- Fix `command not found` error and change it so that logging is always done in rdme.js ([0441255](https://github.com/readmeio/rdme/commit/0441255))
- Fix config in help ([50294e9](https://github.com/readmeio/rdme/commit/50294e9))
- Lower coverage thresholds so the tests pass for now ([a2537cf](https://github.com/readmeio/rdme/commit/a2537cf))
- Prettier ([6d349ec](https://github.com/readmeio/rdme/commit/6d349ec))
- Prettier ([e102789](https://github.com/readmeio/rdme/commit/e102789))
- Refactor ([2ae2155](https://github.com/readmeio/rdme/commit/2ae2155))
- Remove args[0] from being passed into the command ([b31d461](https://github.com/readmeio/rdme/commit/b31d461))
- Remove notes.md ([ec95d89](https://github.com/readmeio/rdme/commit/ec95d89))
- Remove unused fixtures ([5da2fa4](https://github.com/readmeio/rdme/commit/5da2fa4))
- Remove unused lib files ([b93c9ad](https://github.com/readmeio/rdme/commit/b93c9ad))
- Remove unused packages and simplify a few things ([810c7ee](https://github.com/readmeio/rdme/commit/810c7ee))
- Removing old license file stuff ([af305f2](https://github.com/readmeio/rdme/commit/af305f2))
- Rename a few things ([d6e0cec](https://github.com/readmeio/rdme/commit/d6e0cec))
- Replace mocha with jest ([4f471d6](https://github.com/readmeio/rdme/commit/4f471d6))
- Send code coverage to code climate ([6650dae](https://github.com/readmeio/rdme/commit/6650dae))
- Switch swagger command to use promises ([4d76dab](https://github.com/readmeio/rdme/commit/4d76dab))
- Switch to using `config` module ([0f3bfcd](https://github.com/readmeio/rdme/commit/0f3bfcd))
- Tidy up ([1d191f6](https://github.com/readmeio/rdme/commit/1d191f6))
- Tidying up how validation errors are logged from the API ([173ddb9](https://github.com/readmeio/rdme/commit/173ddb9))

## 1.0.0 (2018-03-13)

- [mock] Style the response URLs a bit better ([3159265](https://github.com/readmeio/rdme/commit/3159265))
- 0.2.0 ([dfc6645](https://github.com/readmeio/rdme/commit/dfc6645))
- 0.2.1 ([aa3d304](https://github.com/readmeio/rdme/commit/aa3d304))
- 0.3.0 ([4615cd8](https://github.com/readmeio/rdme/commit/4615cd8))
- 0.3.1 ([d0898a4](https://github.com/readmeio/rdme/commit/d0898a4))
- 0.7.0 ([e632147](https://github.com/readmeio/rdme/commit/e632147))
- 1.0.0 ([9599b62](https://github.com/readmeio/rdme/commit/9599b62))
- Add a todo ([7fc31b8](https://github.com/readmeio/rdme/commit/7fc31b8))
- Add aliases ([de9d2c6](https://github.com/readmeio/rdme/commit/de9d2c6))
- Add animations when uploading Swagger ([cd14652](https://github.com/readmeio/rdme/commit/cd14652))
- Add dep stoopid ([f4a5814](https://github.com/readmeio/rdme/commit/f4a5814))
- Add dependencies ([c71918f](https://github.com/readmeio/rdme/commit/c71918f))
- Add git init ([c75ed34](https://github.com/readmeio/rdme/commit/c75ed34))
- Add information on module specific configurations ([e46828f](https://github.com/readmeio/rdme/commit/e46828f))
- Add lib/help.js ([cf95b23](https://github.com/readmeio/rdme/commit/cf95b23))
- Add mock command ([d852e54](https://github.com/readmeio/rdme/commit/d852e54))
- Add new services ([078b03f](https://github.com/readmeio/rdme/commit/078b03f))
- Add npm modules for the plane! ([09f66a1](https://github.com/readmeio/rdme/commit/09f66a1))
- Add preliminary support for Postman ([bbcaaac](https://github.com/readmeio/rdme/commit/bbcaaac))
- Add readme ([8457852](https://github.com/readmeio/rdme/commit/8457852))
- Add shebang to bin ([52e3bb5](https://github.com/readmeio/rdme/commit/52e3bb5))
- Add some color! ([463c154](https://github.com/readmeio/rdme/commit/463c154))
- Add support for updating swagger file via the api ([fc56e8f](https://github.com/readmeio/rdme/commit/fc56e8f))
- Add the x-api-token to the Swagger file if it doesn't exist ([823e862](https://github.com/readmeio/rdme/commit/823e862))
- Adding first test for creating of new swagger file via the API ([866d0d1](https://github.com/readmeio/rdme/commit/866d0d1))
- api -> oai ([52930f5](https://github.com/readmeio/rdme/commit/52930f5))
- API -> OAI ([6620492](https://github.com/readmeio/rdme/commit/6620492))
- Better error reporting, new URL ([3ca124e](https://github.com/readmeio/rdme/commit/3ca124e))
- bump ([f9e49c1](https://github.com/readmeio/rdme/commit/f9e49c1))
- Bump swagger-inline ([011860d](https://github.com/readmeio/rdme/commit/011860d))
- Bump swagger-inline version ([e17ac76](https://github.com/readmeio/rdme/commit/e17ac76))
- Bump version ([4b66238](https://github.com/readmeio/rdme/commit/4b66238))
- Bump version ([90459c3](https://github.com/readmeio/rdme/commit/90459c3))
- bumpppp ([9a04b29](https://github.com/readmeio/rdme/commit/9a04b29))
- Categorize all options ([9c2a1a5](https://github.com/readmeio/rdme/commit/9c2a1a5))
- Change binary API ([a50c410](https://github.com/readmeio/rdme/commit/a50c410))
- Check version for min ([7e53a6e](https://github.com/readmeio/rdme/commit/7e53a6e))
- Clean things up ([9ecd670](https://github.com/readmeio/rdme/commit/9ecd670))
- Clean up the new user flow ([e673cc1](https://github.com/readmeio/rdme/commit/e673cc1))
- Create LICENSE.md ([07ddb94](https://github.com/readmeio/rdme/commit/07ddb94))
- Do our best to guess the language in git init ([f7223e2](https://github.com/readmeio/rdme/commit/f7223e2))
- Don't print out stuff on add ([cf421ea](https://github.com/readmeio/rdme/commit/cf421ea))
- End process ([202c719](https://github.com/readmeio/rdme/commit/202c719))
- Extend documentation ([21231b1](https://github.com/readmeio/rdme/commit/21231b1))
- file => spec ([a3532b8](https://github.com/readmeio/rdme/commit/a3532b8))
- First bug fixes ([7282551](https://github.com/readmeio/rdme/commit/7282551))
- First commit for rdme ([4667d86](https://github.com/readmeio/rdme/commit/4667d86))
- First draft of api command line tool ([ab0842f](https://github.com/readmeio/rdme/commit/ab0842f))
- First pass at framework for new version ([817cf56](https://github.com/readmeio/rdme/commit/817cf56))
- fix api ([5b34154](https://github.com/readmeio/rdme/commit/5b34154))
- Fix code samples ([69096d1](https://github.com/readmeio/rdme/commit/69096d1))
- Fix error with swagger being dereferenced ([995c66d](https://github.com/readmeio/rdme/commit/995c66d))
- Fix indentation ([b6b3bc6](https://github.com/readmeio/rdme/commit/b6b3bc6))
- Fix swagger upload now that there's a command before the filename ([43ff7f5](https://github.com/readmeio/rdme/commit/43ff7f5))
- Fix syntax error when action was not found (config was undefined) ([54890b9](https://github.com/readmeio/rdme/commit/54890b9))
- Fix the auto-add ID stuff ([acbeece](https://github.com/readmeio/rdme/commit/acbeece))
- Fix the host action ([9f29da3](https://github.com/readmeio/rdme/commit/9f29da3))
- Flip the command ([8a6d0fc](https://github.com/readmeio/rdme/commit/8a6d0fc))
- Get apis.host working with the new node version ([9f1e8a5](https://github.com/readmeio/rdme/commit/9f1e8a5))
- Get ready for v1! ([23be918](https://github.com/readmeio/rdme/commit/23be918))
- If action isn't found, exit ([9f97b7f](https://github.com/readmeio/rdme/commit/9f97b7f))
- If the swagger file exists, add a suffix ([235be23](https://github.com/readmeio/rdme/commit/235be23))
- Include an empty paths so it validates ([2d5282d](https://github.com/readmeio/rdme/commit/2d5282d))
- Initial commit ([c8fbb4c](https://github.com/readmeio/rdme/commit/c8fbb4c))
- It works ([20711cb](https://github.com/readmeio/rdme/commit/20711cb))
- Logging with stoopid ([50f9d89](https://github.com/readmeio/rdme/commit/50f9d89))
- Make `api` work on the command line ([7a06fa8](https://github.com/readmeio/rdme/commit/7a06fa8))
- Make it so mocha tests can console.log ([1b83359](https://github.com/readmeio/rdme/commit/1b83359))
- Make the shorthand show more stuff ([a0b5459](https://github.com/readmeio/rdme/commit/a0b5459))
- Manage users ([086eb64](https://github.com/readmeio/rdme/commit/086eb64))
- Move to dev dependency ([7020043](https://github.com/readmeio/rdme/commit/7020043))
- New version ([c2b7a48](https://github.com/readmeio/rdme/commit/c2b7a48))
- New version! ([85e3d56](https://github.com/readmeio/rdme/commit/85e3d56))
- No need for quotes ([57fea15](https://github.com/readmeio/rdme/commit/57fea15))
- OAI -> OAS ([520edd1](https://github.com/readmeio/rdme/commit/520edd1))
- Open docs in new window ([bbaefb3](https://github.com/readmeio/rdme/commit/bbaefb3))
- parse url queries ([a8ec03c](https://github.com/readmeio/rdme/commit/a8ec03c))
- Quick docs example ([36f3964](https://github.com/readmeio/rdme/commit/36f3964))
- regular expressions and request methods ([f9a75c1](https://github.com/readmeio/rdme/commit/f9a75c1))
- remove console.log() ([c4eaa8c](https://github.com/readmeio/rdme/commit/c4eaa8c))
- Remove default `push` action ([8136f4c](https://github.com/readmeio/rdme/commit/8136f4c))
- Remove git utils ([16c3ad1](https://github.com/readmeio/rdme/commit/16c3ad1))
- Remove serve ([d56e42d](https://github.com/readmeio/rdme/commit/d56e42d))
- Remove x-api-id stuff ([deb6cdc](https://github.com/readmeio/rdme/commit/deb6cdc))
- Removing openap.is stuff ([cfb683b](https://github.com/readmeio/rdme/commit/cfb683b))
- Rename `push` action to `swagger` ([f6b17a5](https://github.com/readmeio/rdme/commit/f6b17a5))
- Secure dying ([fd46441](https://github.com/readmeio/rdme/commit/fd46441))
- Send as json instead of application/x-www-form-urlencoded ([533f8b8](https://github.com/readmeio/rdme/commit/533f8b8))
- Skip currently failing tests ([79d907c](https://github.com/readmeio/rdme/commit/79d907c))
- Some comments ([1d65131](https://github.com/readmeio/rdme/commit/1d65131))
- Some typos ([cc60181](https://github.com/readmeio/rdme/commit/cc60181))
- Start getting login working ([ededb9a](https://github.com/readmeio/rdme/commit/ededb9a))
- Switch to swagger-inline for finding Swagger files ([5bc4ec6](https://github.com/readmeio/rdme/commit/5bc4ec6))
- Update binary ([8558b94](https://github.com/readmeio/rdme/commit/8558b94))
- Update docs to use new `swagger` action ([1365047](https://github.com/readmeio/rdme/commit/1365047))
- Update LICENSE and README ([c993d08](https://github.com/readmeio/rdme/commit/c993d08))
- Update readme ([2ff1828](https://github.com/readmeio/rdme/commit/2ff1828))
- Update README ([6d5583f](https://github.com/readmeio/rdme/commit/6d5583f))
- Update README.md ([dcaef9d](https://github.com/readmeio/rdme/commit/dcaef9d))
- Update README.md ([cff9ef7](https://github.com/readmeio/rdme/commit/cff9ef7))
- Update README.md ([1a8c5a9](https://github.com/readmeio/rdme/commit/1a8c5a9))
- Update README.md ([3ac72a9](https://github.com/readmeio/rdme/commit/3ac72a9))
- Update the format for generate ([e0b1d0c](https://github.com/readmeio/rdme/commit/e0b1d0c))
- Update the package.json ([05a80a2](https://github.com/readmeio/rdme/commit/05a80a2))
- Upgrade ([337845f](https://github.com/readmeio/rdme/commit/337845f))
- Upgrade ([86e6d8c](https://github.com/readmeio/rdme/commit/86e6d8c))
- Upgrrade swagger-inline ([917d237](https://github.com/readmeio/rdme/commit/917d237))
- Validate swagger files ([4bf6f73](https://github.com/readmeio/rdme/commit/4bf6f73))
- version 0.1.2 ([349ba96](https://github.com/readmeio/rdme/commit/349ba96))
- Weight help items ([fffc107](https://github.com/readmeio/rdme/commit/fffc107))
- Whoops, fixing up api url and making it work ([da021fd](https://github.com/readmeio/rdme/commit/da021fd))
