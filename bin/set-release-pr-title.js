#! /usr/bin/env node

// @ts-check
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

import { parse } from 'semver';

import { isDirectRun } from './direct-run.js';

/**
 * Title of the staged release pull request.
 *
 * `changesets/action` only accepts a static `pr-title`, and it writes that
 * title again every time it updates the pull request. The version job sets
 * this from the version `changeset version` just wrote, so a later bump
 * replaces `build(release): v11.0.0` with `build(release): v11.1.0`.
 *
 * @param {string} version `package.json` version
 */
export function releasePullRequestTitle(version) {
  const parsed = typeof version === 'string' ? parse(version) : null;

  if (!parsed) {
    throw new Error(`Unable to parse version "${version}".`);
  }

  return `build(release): v${parsed.version}`;
}

function main() {
  const prNumber = process.env.PR_NUMBER?.trim();

  if (!prNumber || !/^\d+$/.test(prNumber)) {
    throw new Error('PR_NUMBER must be the release pull request number.');
  }

  // The version action has just run `changeset version` in this workspace and
  // pushed that tree. The commit goes through the GitHub API and leaves this
  // `package.json` in place, so it is the version on the release pull request.
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const title = releasePullRequestTitle(pkg.version);
  const current = execFileSync('gh', ['pr', 'view', prNumber, '--json', 'title', '--jq', '.title'], {
    encoding: 'utf8',
  }).trim();

  if (current === title) {
    // oxlint-disable-next-line no-console -- This file is a release executable.
    console.log(`Release pull request #${prNumber} is already titled ${title}`);
    return;
  }

  execFileSync('gh', ['pr', 'edit', prNumber, '--title', title], { stdio: 'inherit' });
  // oxlint-disable-next-line no-console -- This file is a release executable.
  console.log(`Renamed release pull request #${prNumber} to ${title}`);
}

if (isDirectRun(import.meta.url)) {
  main();
}
