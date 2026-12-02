#! /usr/bin/env node

// @ts-check
import { execFile as unpromisifiedExecFile } from 'node:child_process';
import { promisify } from 'node:util';

import { parse } from 'semver';

import { packageVersionAt, releaseCommitSha } from './major-version-tag.js';

const execFile = promisify(unpromisifiedExecFile);

/**
 * @param {string[]} args
 */
async function git(args) {
  await execFile('git', args);
}

/**
 * @param {string} tag
 * @param {string} commit
 */
async function pushTagIfMissing(tag, commit) {
  const { stdout } = await execFile('git', ['ls-remote', '--tags', 'origin', `refs/tags/${tag}`]);

  if (stdout.trim()) {
    // oxlint-disable-next-line no-console -- This file is a release executable.
    console.log(`Tag ${tag} already exists`);
    return;
  }

  await git(['tag', tag, commit]);
  await git(['push', 'origin', `refs/tags/${tag}`]);
  // oxlint-disable-next-line no-console -- This file is a release executable.
  console.log(`Created and pushed ${tag}`);
}

/**
 * Push `vX.Y.Z` and the unprefixed tag at the release commit, then move the floating major tag on main.
 * The checkout is the workflow commit. `commit` introduced the version and may be older.
 *
 * @param {string} commit
 */
async function pushExtraReleaseTags(commit) {
  const version = packageVersionAt(commit);

  if (!version) {
    throw new Error(`Unable to read package.json at ${commit}.`);
  }

  const parsed = parse(version);

  if (!parsed) {
    throw new Error(`Unable to parse version "${version}".`);
  }

  if (parsed.prerelease.length) {
    throw new Error(`Refusing to tag prerelease version ${version}.`);
  }

  await pushTagIfMissing(`v${version}`, commit);
  await pushTagIfMissing(version, commit);
  await execFile(process.execPath, ['bin/set-major-version-tag.js', 'push', commit], { stdio: 'inherit' });
}

try {
  await pushExtraReleaseTags(releaseCommitSha(process.argv[2]));
} catch (error) {
  // oxlint-disable-next-line no-console -- This file is a release executable.
  console.error(error);
  process.exit(1);
}
