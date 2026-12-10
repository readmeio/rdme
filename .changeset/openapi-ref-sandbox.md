---
"rdme": patch
---

Confine filesystem `$ref`s to the working directory when validating and bundling an API definition.

`oas` 40.1.0, `oas-normalize` 20, and `@readme/openapi-parser` 12 refuse a `$ref` that points outside a root directory. A local spec is jailed to the working directory (or to its own directory when the file lives outside that directory). A URL is not given a local root, so a remote definition cannot read files off disk. Relative refs inside the working directory, including `../` that stays in the project, still resolve.
