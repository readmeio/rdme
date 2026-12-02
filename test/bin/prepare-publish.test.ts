import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

import { changelogSection } from '../../bin/create-github-release.js';
import {
  findVersionIntroducedCommit,
  isMissingFromRegistry,
  isReleaseMissing,
  majorTagToMove,
  shouldFinishRelease,
  shouldMoveMajorTag,
  shouldPublishVersion,
  tagPointsAt,
  versionHistory,
} from '../../bin/prepare-publish.js';
import { getPublishPlan } from '../../bin/publish.js';

/**
 * @param {string} cwd
 * @param {string[]} args
 * @param {Record<string, string>} [env]
 */
function git(cwd, args, env = {}) {
  return execFileSync('git', args, { cwd, encoding: 'utf8', env: { ...process.env, ...env } }).trim();
}

/**
 * @param {string} cwd
 * @param {string} message
 * @param {string} date
 */
function commit(cwd, message, date) {
  git(cwd, ['add', '-A']);
  git(cwd, ['commit', '-m', message], { GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date });
  return git(cwd, ['rev-parse', 'HEAD']);
}

/**
 * The walk `versionHistory` used to do: every parent, newest first.
 *
 * @param {string} cwd
 * @param {string} version
 */
function introducedWithoutFirstParent(cwd, version) {
  const shas = git(cwd, ['rev-list', 'HEAD']).split('\n').filter(Boolean);
  let introduced;

  for (const sha of shas) {
    const entryVersion = JSON.parse(git(cwd, ['show', `${sha}:package.json`])).version;
    if (entryVersion !== version) break;
    introduced = sha;
  }

  return introduced;
}

describe('findVersionIntroducedCommit', () => {
  it('returns the oldest commit that still has this version', () => {
    expect(
      findVersionIntroducedCommit('10.10.2', [
        { sha: 'newer', version: '10.10.2' },
        { sha: 'release', version: '10.10.2' },
        { sha: 'previous', version: '10.10.1' },
      ]),
    ).toBe('release');
  });

  it('returns the only commit when history starts at this version', () => {
    expect(findVersionIntroducedCommit('11.0.0', [{ sha: 'root', version: '11.0.0' }])).toBe('root');
  });

  it('fails when the version is not at the tip of the history', () => {
    expect(() => findVersionIntroducedCommit('10.10.2', [{ sha: 'other', version: '10.10.1' }])).toThrow(
      'introduced 10.10.2',
    );
  });
});

describe('versionHistory', () => {
  it('keeps the release commit when a later merge has a newer parent on the old version', () => {
    const cwd = mkdtempSync(path.join(tmpdir(), 'rdme-release-history-'));
    git(cwd, ['init', '-b', 'main']);
    git(cwd, ['config', 'user.email', 't@example.com']);
    git(cwd, ['config', 'user.name', 't']);

    writeFileSync(path.join(cwd, 'package.json'), '{"version":"10.10.2"}\n');
    const base = commit(cwd, 'base', '2024-01-01T00:00:00Z');

    writeFileSync(path.join(cwd, 'package.json'), '{"version":"11.0.0"}\n');
    const release = commit(cwd, 'release', '2024-02-01T00:00:00Z');

    git(cwd, ['checkout', '-q', '-b', 'feature', base]);
    writeFileSync(path.join(cwd, 'feature.txt'), 'feature\n');
    commit(cwd, 'feature', '2024-03-01T00:00:00Z');

    git(cwd, ['checkout', '-q', 'main']);
    git(cwd, ['merge', '--no-ff', 'feature', '-m', 'merge feature'], {
      GIT_AUTHOR_DATE: '2024-04-01T00:00:00Z',
      GIT_COMMITTER_DATE: '2024-04-01T00:00:00Z',
    });
    const merge = git(cwd, ['rev-parse', 'HEAD']);

    expect(introducedWithoutFirstParent(cwd, '11.0.0')).toBe(merge);
    expect(findVersionIntroducedCommit('11.0.0', versionHistory(cwd))).toBe(release);
  });
});

describe('shouldPublishVersion', () => {
  it('publishes a stable version npm does not have', () => {
    expect(shouldPublishVersion(getPublishPlan('refs/heads/main', '10.10.2'), '10.10.2', [])).toBe(true);
  });

  it('skips a version npm already has, including after an empty changeset', () => {
    expect(shouldPublishVersion(getPublishPlan('refs/heads/main', '10.10.2'), '10.10.2', ['10.10.2'])).toBe(false);
  });

  it('skips prereleases', () => {
    expect(shouldPublishVersion(getPublishPlan('refs/heads/main', '10.10.2-next.1'), '10.10.2-next.1', [])).toBe(false);
  });
});

describe('isMissingFromRegistry', () => {
  it('recognizes the npm view 404', () => {
    expect(isMissingFromRegistry({ status: 1, stderr: 'npm error code E404\n', stdout: '' })).toBe(true);
    expect(isMissingFromRegistry({ status: 1, stderr: 'npm error code EAI_AGAIN\n', stdout: '' })).toBe(false);
  });
});

describe('tagPointsAt', () => {
  const stdout = [
    'aaa\trefs/tags/11.0.1',
    'bbb\trefs/tags/v11',
    'ccc\trefs/tags/v11^{}',
    'ccc\trefs/tags/v11.0.1',
  ].join('\n');

  it('reads a lightweight tag as the commit it points at', () => {
    expect(tagPointsAt(stdout, '11.0.1')).toBe('aaa');
    expect(tagPointsAt(stdout, 'v11.0.1')).toBe('ccc');
  });

  it('uses the peeled commit for an annotated tag', () => {
    expect(tagPointsAt(stdout, 'v11')).toBe('ccc');
  });

  it('returns an empty string when the tag is absent', () => {
    expect(tagPointsAt(stdout, 'v11.0.2')).toBe('');
  });
});

describe('isReleaseMissing', () => {
  it('recognizes a missing GitHub release', () => {
    expect(isReleaseMissing({ status: 1, stderr: 'release not found\n', stdout: '' })).toBe(true);
    expect(isReleaseMissing({ status: 1, stderr: 'HTTP 401: Bad credentials\n', stdout: '' })).toBe(false);
  });
});

describe('majorTagToMove', () => {
  it('moves the floating major tag from main', () => {
    expect(majorTagToMove('refs/heads/main', '11.0.1')).toBe('v11');
  });

  it('leaves the tag alone on v9 and for a 9.x version', () => {
    expect(majorTagToMove('refs/heads/v9', '9.2.4')).toBeUndefined();
    expect(majorTagToMove('refs/heads/main', '9.2.4')).toBeUndefined();
  });
});

describe('shouldMoveMajorTag', () => {
  const current = { version: '11.0.1', commit: 'release' };

  it('creates a missing floating tag', () => {
    expect(shouldMoveMajorTag({ ...current, remoteCommit: '', remoteVersion: '' })).toBe(true);
  });

  it('moves the tag forward from an older version and onto the release commit', () => {
    expect(shouldMoveMajorTag({ ...current, remoteCommit: 'older', remoteVersion: '11.0.0' })).toBe(true);
    expect(shouldMoveMajorTag({ ...current, remoteCommit: 'later', remoteVersion: '11.0.1' })).toBe(true);
  });

  it('leaves a newer tag and an already correct tag in place', () => {
    expect(shouldMoveMajorTag({ ...current, remoteCommit: 'newer', remoteVersion: '11.0.2' })).toBe(false);
    expect(shouldMoveMajorTag({ ...current, remoteCommit: 'release', remoteVersion: '11.0.1' })).toBe(false);
  });

  it('does not move when the remote version cannot be read', () => {
    expect(shouldMoveMajorTag({ ...current, remoteCommit: 'somewhere', remoteVersion: '' })).toBe(false);
  });
});

describe('shouldFinishRelease', () => {
  const ready = {
    plan: {},
    version: '11.0.1',
    commit: 'release',
    hasVersionTag: true,
    hasPrefixedTag: true,
    hasRelease: true,
    majorTag: { commit: 'release', version: '11.0.1' },
  };

  it('finishes when the version tag, prefixed tag, or GitHub release is missing', () => {
    expect(shouldFinishRelease({ ...ready, hasVersionTag: false })).toBe(true);
    expect(shouldFinishRelease({ ...ready, hasPrefixedTag: false })).toBe(true);
    expect(shouldFinishRelease({ ...ready, hasRelease: false })).toBe(true);
  });

  it('finishes when the floating major tag is missing or points at an older version', () => {
    expect(shouldFinishRelease({ ...ready, majorTag: { commit: '', version: '' } })).toBe(true);
    expect(shouldFinishRelease({ ...ready, majorTag: { commit: 'older', version: '11.0.0' } })).toBe(true);
  });

  it('does not finish a release whose floating tag already points at a newer version', () => {
    expect(shouldFinishRelease({ ...ready, majorTag: { commit: 'newer', version: '11.0.2' } })).toBe(false);
    expect(shouldFinishRelease({ ...ready, majorTag: { commit: 'somewhere', version: '' } })).toBe(false);
  });

  it('stops once every release artifact is on the release commit', () => {
    expect(shouldFinishRelease(ready)).toBe(false);
  });

  it('does not require a floating major tag when this ref does not move one', () => {
    expect(
      shouldFinishRelease({
        plan: {},
        commit: 'release',
        hasVersionTag: true,
        hasPrefixedTag: true,
        hasRelease: true,
      }),
    ).toBe(false);
  });

  it('does not finish a skipped or refused release', () => {
    expect(shouldFinishRelease({ ...ready, hasRelease: false, plan: { skip: 'prerelease' } })).toBe(false);
    expect(shouldFinishRelease({ ...ready, hasRelease: false, plan: { error: 'refused' } })).toBe(false);
  });
});

describe('changelogSection', () => {
  it('reads the changesets heading for this version and stops at the next one', () => {
    const markdown = [
      '## 11.0.0',
      '',
      '### Major Changes',
      '',
      '- Drop Node.js 20',
      '',
      '## 10.10.2',
      '',
      '- older',
    ].join('\n');

    expect(changelogSection(markdown, '11.0.0')).toBe(
      ['## 11.0.0', '', '### Major Changes', '', '- Drop Node.js 20'].join('\n'),
    );
  });
});
