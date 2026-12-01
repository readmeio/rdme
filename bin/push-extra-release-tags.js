#! /usr/bin/env node

// @ts-check
import { execFile as unpromisifiedExecFile } from 'node:child_process';
import { promisify } from 'node:util';

import { parse } from 'semver';

import pkg from '../package.json' with { type: 'json' };

const execFile = promisify(unpromisifiedExecFile);

/**
 * @param {string[]} args
 */
async function git(args) {
  await execFile('git', args);
}

/**
 * @param {string} tag
 */
async function pushTagIfMissing(tag) {
  const { stdout } = await execFile('git', ['ls-remote', '--tags', 'origin', `refs/tags/${tag}`]);

  if (stdout.trim()) {
    // oxlint-disable-next-line no-console -- This file is a release executable.
    console.log(`Tag ${tag} already exists`);
    return;
  }

  await git(['tag', tag]);
  await git(['push', 'origin', `refs/tags/${tag}`]);
  // oxlint-disable-next-line no-console -- This file is a release executable.
  console.log(`Created and pushed ${tag}`);
}

/**
 * Push `vX.Y.Z` and the unprefixed tag at HEAD, then move the floating major tag on main.
 * HEAD is the commit that introduced the version, which may be older than the workflow run.
 */
async function pushExtraReleaseTags() {
  const parsed = parse(pkg.version);

  if (!parsed) {
    throw new Error(`Unable to parse version "${pkg.version}".`);
  }

  if (parsed.prerelease.length) {
    throw new Error(`Refusing to tag prerelease version ${pkg.version}.`);
  }

  await pushTagIfMissing(`v${pkg.version}`);
  await pushTagIfMissing(pkg.version);
  await execFile(process.execPath, ['bin/set-major-version-tag.js', 'push'], { stdio: 'inherit' });
}

try {
  await pushExtraReleaseTags();
} catch (error) {
  // oxlint-disable-next-line no-console -- This file is a release executable.
  console.error(error);
  process.exit(1);
}
