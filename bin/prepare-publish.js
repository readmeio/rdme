#! /usr/bin/env node

// @ts-check
import { execFileSync } from 'node:child_process';
import { appendFileSync, readFileSync } from 'node:fs';

import { parse } from 'semver';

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
 * Commit a tag points at, from `git ls-remote --tags` output.
 * Annotated tags also have a peeled `refs/tags/<tag>^{}` line. That line is the
 * commit. Lightweight tags only have the tag line, and its SHA is the commit.
 *
 * @param {string} stdout
 * @param {string} tag
 * @returns {string} commit SHA, or `''` when the tag is absent
 */
export function tagPointsAt(stdout, tag) {
  /** @type {Map<string, string>} */
  const refs = new Map();

  for (const line of stdout.split('\n')) {
    const [sha, ref] = line.trim().split(/\s+/);
    if (sha && ref) refs.set(ref, sha);
  }

  return refs.get(`refs/tags/${tag}^{}`) || refs.get(`refs/tags/${tag}`) || '';
}

/**
 * `gh release view` exits 1 with `release not found` when the release is absent.
 *
 * @param {{ status: number | null, stderr?: string, stdout?: string }} result
 */
export function isReleaseMissing(result) {
  return result.status === 1 && /release not found/i.test(`${result.stderr ?? ''}\n${result.stdout ?? ''}`);
}

/**
 * Whether the tags job should still create the GitHub tag and release.
 * npm already having the version does not do that work. A retry after a
 * successful publish and a failed tags job has to be able to finish it.
 * Omit `majorTagCommit` when this ref does not move the floating major tag.
 * Pass `''` when that tag should exist and does not.
 *
 * @param {{
 *   plan: { error?: string, skip?: string },
 *   commit: string,
 *   hasVersionTag: boolean,
 *   hasPrefixedTag: boolean,
 *   hasRelease: boolean,
 *   majorTagCommit?: string,
 * }} state
 */
export function shouldFinishRelease(state) {
  if (state.plan.error || state.plan.skip) return false;
  if (!state.hasVersionTag || !state.hasPrefixedTag || !state.hasRelease) return true;
  if (state.majorTagCommit !== undefined && state.majorTagCommit !== state.commit) return true;
  return false;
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

/**
 * @param {string[]} tags
 * @returns {Record<string, string>}
 */
function listTagCommits(tags) {
  const patterns = tags.flatMap(tag => [`refs/tags/${tag}`, `refs/tags/${tag}^{}`]);
  const stdout = execFileSync('git', ['ls-remote', '--tags', 'origin', ...patterns], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  return Object.fromEntries(tags.map(tag => [tag, tagPointsAt(stdout, tag)]));
}

/**
 * @param {string} tag
 */
function githubReleaseExists(tag) {
  try {
    execFileSync('gh', ['release', 'view', tag], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    return true;
  } catch (error) {
    const result =
      /** @type {{ status?: number, stderr?: { toString(): string }, stdout?: { toString(): string } }} */ (error);
    const status = result.status ?? null;
    const stderr = result.stderr?.toString() ?? '';
    const stdout = result.stdout?.toString() ?? '';

    if (isReleaseMissing({ status, stderr, stdout })) return false;
    throw error;
  }
}

/**
 * The floating major tag is only moved from `main`, and `v9` is a branch.
 * This matches `bin/set-major-version-tag.js`.
 *
 * @param {string | undefined} ref
 * @param {string} version
 */
export function majorTagToMove(ref, version) {
  if (ref !== 'refs/heads/main') return;

  const parsed = parse(version);
  if (!parsed || parsed.major === 9) return;
  return `v${parsed.major}`;
}

/**
 * @param {{ error?: string, skip?: string }} plan
 * @param {string | undefined} ref
 * @param {string} version
 * @param {string} commit
 */
function releaseStillNeeded(plan, ref, version, commit) {
  const major = majorTagToMove(ref, version);
  const names = [`v${version}`, version, ...(major ? [major] : [])];

  try {
    const tags = listTagCommits(names);
    return shouldFinishRelease({
      plan,
      commit,
      hasVersionTag: tags[version] !== '',
      hasPrefixedTag: tags[`v${version}`] !== '',
      hasRelease: githubReleaseExists(`v${version}`),
      ...(major ? { majorTagCommit: tags[major] ?? '' } : {}),
    });
  } catch (error) {
    // A lookup failure must not skip the tags job. The tag and release scripts
    // are safe to run again: existing version tags and GitHub releases are left
    // in place, and the floating major tag is moved onto this release commit.
    // oxlint-disable-next-line no-console -- This file is a release executable.
    console.error('Unable to confirm the GitHub tag and release. The tags job will run.');
    // oxlint-disable-next-line no-console -- This file is a release executable.
    console.error(error);
    return true;
  }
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
  // Prereleases are not failed releases. Do not ask the tags job to repair them.
  const finish = plan.skip ? false : releaseStillNeeded(plan, process.env.GITHUB_REF, pkg.version, commit);

  writeOutput('publish', String(publish));
  writeOutput('finish', String(finish));
  writeOutput('commit', commit);

  const publishText = publish ? `will publish ${commit}` : 'is already published or skipped';
  const finishText = plan.skip
    ? ''
    : finish
      ? '; tags and the GitHub release still need to be created'
      : '; tags and the GitHub release already exist';

  // oxlint-disable-next-line no-console -- This file is a release executable.
  console.log(`${pkg.name}@${pkg.version} ${publishText}${finishText}`);
}

if (isDirectRun(import.meta.url)) {
  main();
}
