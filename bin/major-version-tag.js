// @ts-check
import { execFileSync } from 'node:child_process';

import { compare, parse } from 'semver';

/**
 * Where a floating major tag points.
 * `missing` creates the tag. `unreadable` leaves it alone. `present` is compared.
 *
 * @typedef {{ kind: 'missing' }} MissingMajorTag
 * @typedef {{ kind: 'unreadable', commit: string }} UnreadableMajorTag
 * @typedef {{ kind: 'present', commit: string, version: string }} PresentMajorTag
 * @typedef {MissingMajorTag | UnreadableMajorTag | PresentMajorTag} RemoteMajorTag
 */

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
 * Floating major tag for this ref.
 * The tag is only moved from `main`. `v9` is a branch, so that name is never a floating tag.
 *
 * @param {string | undefined} ref
 * @param {string} version
 * @returns {{ tag: string } | { skip: string }}
 */
export function majorTagToMove(ref, version) {
  if (ref !== 'refs/heads/main') {
    return { skip: `Running with the following ref: ${ref || 'n/a'}, not setting major version tag` };
  }

  const parsed = parse(version);

  if (!parsed) {
    throw new Error(`Unable to extract semver data from the package.json version "${version}".`);
  }

  if (parsed.prerelease.length) {
    return { skip: 'Pre-release version, not setting major version tag' };
  }

  if (parsed.major === 9) {
    return { skip: 'A `v9` ref already exists, not setting major version tag' };
  }

  return { tag: `v${parsed.major}` };
}

/**
 * Package version at `commit`, or `''` when that commit cannot be read.
 * A newer release is not an ancestor of an older workflow rerun, so the commit
 * is fetched when it is absent locally. A failed fetch stays unknown rather
 * than looking like a missing tag.
 *
 * @param {string} commit
 * @param {string} [cwd]
 */
export function packageVersionAt(commit, cwd = process.cwd()) {
  const read = () => {
    const version = JSON.parse(
      execFileSync('git', ['show', `${commit}:package.json`], { cwd, encoding: 'utf8' }),
    ).version;
    return typeof version === 'string' ? version : '';
  };

  try {
    return read();
  } catch {
    try {
      execFileSync('git', ['fetch', '--depth', '1', 'origin', commit], { cwd, stdio: 'ignore' });
      return read();
    } catch {
      return '';
    }
  }
}

/**
 * Remote floating tag from the commit it points at and the version at that commit.
 * An empty commit is a missing tag. An empty version is a tag whose package version
 * could not be read.
 *
 * @param {string} commit
 * @param {string} version
 * @returns {RemoteMajorTag}
 */
export function describeRemoteMajorTag(commit, version) {
  if (!commit) return { kind: 'missing' };
  if (!version) return { kind: 'unreadable', commit };
  return { kind: 'present', commit, version };
}

/**
 * @param {string} tag
 * @param {string} [cwd]
 * @returns {RemoteMajorTag}
 */
export function readRemoteMajorTag(tag, cwd = process.cwd()) {
  const stdout = execFileSync('git', ['ls-remote', 'origin', `refs/tags/${tag}`, `refs/tags/${tag}^{}`], {
    cwd,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  const commit = tagPointsAt(stdout, tag);
  if (!commit) return { kind: 'missing' };

  return describeRemoteMajorTag(commit, packageVersionAt(commit, cwd));
}

/**
 * Whether to move the floating major tag onto this release commit.
 * A missing tag is created. A tag that already points at a newer version stays
 * there, and so does a tag whose version cannot be read: a rerun of an older
 * release, or a failed lookup, must not roll `vN` backward.
 * The same version is moved when it points at a commit other than the one that
 * introduced the release.
 *
 * @param {string} version
 * @param {string} commit release commit
 * @param {RemoteMajorTag} remote
 */
export function shouldMoveMajorTag(version, commit, remote) {
  if (remote.kind === 'missing') return true;
  if (remote.kind === 'unreadable') return false;

  const current = parse(version);
  const existing = parse(remote.version);
  if (!current || !existing) return false;
  if (compare(existing, current) > 0) return false;
  if (compare(existing, current) < 0) return true;
  return remote.commit !== commit;
}

/**
 * Full SHA of the commit that introduced the version.
 * Tag scripts stay checked out at the workflow commit and tag this one.
 *
 * @param {string | undefined} commit
 */
export function releaseCommitSha(commit) {
  if (!commit || !/^[0-9a-f]{40}$/i.test(commit)) {
    throw new Error('Pass the 40-character SHA of the commit that introduced the version.');
  }

  return commit;
}
