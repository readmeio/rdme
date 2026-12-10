---
"rdme": major
---

Confine filesystem `$ref`s to the working directory when validating and bundling an API definition.

A local spec is jailed to the working directory, or to its own directory when the file lives outside that directory. A URL is not given a local root, so a remote definition cannot read files off disk. Relative refs inside the working directory, including `../` that stays in the project, still resolve.
