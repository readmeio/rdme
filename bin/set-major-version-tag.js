#! /usr/bin/env node

// @ts-check
import { execFile as unpromisifiedExecFile } from 'node:child_process';
import { promisify } from 'node:util';

import { parse } from 'semver';

import pkg from '../package.json' with { type: 'json' };

import { isDirectRun } from './direct-run.js';
import { shouldMoveMajorTag, tagPointsAt } from './prepare-publish.js';

const execFile = promisify(unpromisifiedExecFile);

/**
 * @param {string} commit
 */
async function packageVersionAt(commit) {
  const read = async () => {
    const { stdout } = await execFile('git', ['show', `${commit}:package.json`], { encoding: 'utf8' });
    const version = JSON.parse(stdout).version;
    return typeof version === 'string' ? version : '';
  };

  try {
    return await read();
  } catch {
    try {
      await execFile('git', ['fetch', '--depth', '1', 'origin', commit]);
      return await read();
    } catch {
      return '';
    }
  }
}

/**
 * Where the remote floating tag points, including the package version at that
 * commit. An empty commit means the tag is absent. An empty version means the
 * tag exists but its package version could not be read, which must not be
 * treated as a missing tag.
 *
 * @param {string} tag
 */
async function remoteMajorTag(tag) {
  const { stdout } = await execFile('git', ['ls-remote', 'origin', `refs/tags/${tag}`, `refs/tags/${tag}^{}`], {
    encoding: 'utf8',
  });
  const commit = tagPointsAt(stdout, tag);
  if (!commit) return { commit: '', version: '' };

  return { commit, version: await packageVersionAt(commit) };
}

/**
 * Runs command and logs all output
 *
 * @param {string[]} args arguments to pass to git command
 */
async function runGitCmd(args) {
  // Promise-based approach grabbed from here: https://stackoverflow.com/a/63027900
  const execCmd = execFile('git', args);
  const child = execCmd.child;

  child.stdout?.on('data', chunk => {
    // oxlint-disable-next-line no-console -- This is in an executable.
    console.log(chunk.toString());
  });

  child.stderr?.on('data', chunk => {
    // oxlint-disable-next-line no-console -- This is in an executable.
    console.error(chunk.toString());
  });

  await execCmd;
}

/**
 * Sets major git tag as part of release process
 *
 * @example v7
 */
async function setMajorVersionTag() {
  try {
    // The major version tag should only be set when releasing on the `main` branch
    if (process.env.GITHUB_REF !== 'refs/heads/main') {
      // oxlint-disable-next-line no-console -- This is in an executable.
      console.warn(`Running with the following ref: ${process.env.GITHUB_REF || 'n/a'}, not setting major version tag`);
      return;
    }

    const parsedVersion = parse(pkg.version);

    if (!parsedVersion) {
      throw new Error('Unable to extract semver data from the `package.json` version.');
    }

    if (parsedVersion.prerelease.length) {
      // oxlint-disable-next-line no-console -- This is in an executable.
      console.warn('Pre-release version, not setting major version tag');
      return;
    }

    const majorTag = `v${parsedVersion.major}`;

    // we maintain a v9 branch, this just ensures that we don't attempt to also push a tag with the same ref
    if (majorTag === 'v9') {
      // oxlint-disable-next-line no-console -- This is in an executable.
      console.warn('A `v9` ref already exists, not setting major version tag');
      return;
    }

    const head = (await execFile('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' })).stdout.toString().trim();
    const remote = await remoteMajorTag(majorTag);

    if (
      !shouldMoveMajorTag({
        version: pkg.version,
        commit: head,
        remoteCommit: remote.commit,
        remoteVersion: remote.version,
      })
    ) {
      // oxlint-disable-next-line no-console -- This is in an executable.
      console.log(`Leaving ${majorTag} in place`);
      return;
    }

    await runGitCmd(['tag', majorTag, '--force', '--message', `Top-level tag pointing to ${parsedVersion.version}`]);

    const args = process.argv.slice(2);

    if (args[0] === 'push') {
      await runGitCmd(['push', 'origin', majorTag, '--force']);

      // oxlint-disable-next-line no-console -- This is in an executable.
      console.log(`🏷️  Created and pushed ${majorTag}`);
    } else {
      // oxlint-disable-next-line no-console -- This is in an executable.
      console.log("Not pushing, missing 'push' argument");
    }
  } catch (e) {
    // oxlint-disable-next-line no-console -- This is in an executable.
    console.error('Error running git major version tagging script!');

    // oxlint-disable-next-line no-console -- This is in an executable.
    console.error(e);
    process.exit(1);
  }
}

if (isDirectRun(import.meta.url)) {
  await setMajorVersionTag();
}
