#! /usr/bin/env node

// @ts-check
import { execFile as unpromisifiedExecFile } from 'node:child_process';
import { promisify } from 'node:util';

import { isDirectRun } from './direct-run.js';
import {
  majorTagToMove,
  packageVersionAt,
  readRemoteMajorTag,
  releaseCommitSha,
  shouldMoveMajorTag,
} from './major-version-tag.js';

const execFile = promisify(unpromisifiedExecFile);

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
 * Move the floating major tag onto the release commit.
 * The checkout can be a later workflow commit. `commit` is the one that introduced the version.
 *
 * @example v7
 */
async function setMajorVersionTag() {
  try {
    const args = process.argv.slice(2);
    const push = args[0] === 'push';
    const commit = releaseCommitSha(push ? args[1] : args[0]);
    const version = packageVersionAt(commit);

    if (!version) {
      throw new Error(`Unable to read package.json at ${commit}.`);
    }

    const decision = majorTagToMove(process.env.GITHUB_REF, version);

    if (!('tag' in decision)) {
      // oxlint-disable-next-line no-console -- This is in an executable.
      console.warn(decision.skip);
      return;
    }

    if (!shouldMoveMajorTag(version, commit, readRemoteMajorTag(decision.tag))) {
      // oxlint-disable-next-line no-console -- This is in an executable.
      console.log(`Leaving ${decision.tag} in place`);
      return;
    }

    await runGitCmd(['tag', '--force', '--message', `Top-level tag pointing to ${version}`, decision.tag, commit]);

    if (push) {
      await runGitCmd(['push', 'origin', decision.tag, '--force']);

      // oxlint-disable-next-line no-console -- This is in an executable.
      console.log(`🏷️  Created and pushed ${decision.tag}`);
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
