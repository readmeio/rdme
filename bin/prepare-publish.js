#! /usr/bin/env node

// @ts-check
import { execFileSync } from 'node:child_process';
import { appendFileSync, readFileSync } from 'node:fs';

import { isDirectRun } from './direct-run.js';
import { getPublishPlan } from './publish.js';

/**
 * Oldest commit in a newest-first history that still has `version`.
 * On a first-parent history this is the commit that introduced the version on
 * the branch. Later commits can contain code that is not part of this release.
 *
 * @param {string} version
 * @param {{ sha: string, version: string }[]} historyNewestFirst
 */
export function findVersionIntroducedCommit(version, historyNewestFirst) {
  let introduced;

  for (const entry of historyNewestFirst) {
    if (entry.version !== version) break;
    introduced = entry.sha;
  }

  if (!introduced) {
    throw new Error(`Unable to find the commit that introduced ${version}.`);
  }

  return introduced;
}

/**
 * Publish when this ref is allowed to and npm does not already have the version.
 * `select-mode` is not an input: an empty changeset makes that action return `none`.
 *
 * @param {{ error?: string, skip?: string }} plan
 * @param {string} version
 * @param {string[]} publishedVersions
 */
export function shouldPublishVersion(plan, version, publishedVersions) {
  if (plan.error || plan.skip) return false;
  return !publishedVersions.includes(version);
}

/**
 * `npm view` exits 1 with `E404` when the version is absent.
 *
 * @param {{ status: number | null, stderr?: string, stdout?: string }} result
 */
export function isMissingFromRegistry(result) {
  return result.status === 1 && /\bE404\b/.test(`${result.stderr ?? ''}\n${result.stdout ?? ''}`);
}

/**
 * @param {string} name
 * @param {string} version
 */
function npmHasVersion(name, version) {
  try {
    const stdout = execFileSync('npm', ['view', `${name}@${version}`, 'version'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    return stdout.trim() === version;
  } catch (error) {
    const result =
      /** @type {{ status?: number, stderr?: { toString(): string }, stdout?: { toString(): string } }} */ (error);
    const status = result.status ?? null;
    const stderr = result.stderr?.toString() ?? '';
    const stdout = result.stdout?.toString() ?? '';

    if (isMissingFromRegistry({ status, stderr, stdout })) return false;
    throw error;
  }
}

/**
 * First-parent history of HEAD, newest first, through the first commit whose
 * version differs. `git rev-list` without `--first-parent` can visit a newer
 * side-branch parent and stop before the release commit.
 *
 * @param {string} [cwd]
 */
export function versionHistory(cwd = process.cwd()) {
  const shas = execFileSync('git', ['rev-list', '--first-parent', 'HEAD'], { cwd, encoding: 'utf8' })
    .trim()
    .split('\n')
    .filter(Boolean);
  /** @type {{ sha: string, version: string }[]} */
  const history = [];

  for (const sha of shas) {
    let version;
    try {
      version = JSON.parse(execFileSync('git', ['show', `${sha}:package.json`], { cwd, encoding: 'utf8' })).version;
    } catch {
      break;
    }

    history.push({ sha, version });
    if (history.length > 1 && version !== history[0].version) break;
  }

  return history;
}

function writeOutput(key, value) {
  const file = process.env.GITHUB_OUTPUT;
  if (!file) return;
  appendFileSync(file, `${key}=${value}\n`);
}

function main() {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const plan = getPublishPlan(process.env.GITHUB_REF, pkg.version);

  if (plan.error) {
    // oxlint-disable-next-line no-console -- This file is a release executable.
    console.error(plan.error);
    process.exit(1);
  }

  const history = versionHistory();
  const commit = findVersionIntroducedCommit(pkg.version, history);
  const onNpm = plan.skip ? false : npmHasVersion(pkg.name, pkg.version);
  const publish = shouldPublishVersion(plan, pkg.version, onNpm ? [pkg.version] : []);

  writeOutput('publish', String(publish));
  writeOutput('commit', commit);

  // oxlint-disable-next-line no-console -- This file is a release executable.
  console.log(`${pkg.name}@${pkg.version} ${publish ? `will publish ${commit}` : 'is already published or skipped'}`);
}

if (isDirectRun(import.meta.url)) {
  main();
}
