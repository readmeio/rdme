---
"rdme": patch
---

A few fixes for `rdme pages upload` and `rdme pages export`:

- `rdme pages upload` now stops with one clear error when `--section` doesn't match a section in your project, instead of failing on every file.
- When uploading to a guide section, frontmatter is now checked against what guide pages accept, so reference-only attributes like `api` get caught before anything is uploaded.
- Legacy `category` and `parentDoc` IDs that get autofixed during `rdme pages upload` now point at the section you're uploading to.
- `rdme pages export` no longer writes `api_config` into frontmatter, which `rdme pages upload` would then reject.
