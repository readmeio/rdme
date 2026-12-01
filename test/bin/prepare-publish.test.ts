import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

import { changelogSection } from '../../bin/create-github-release.js';
import {
  findVersionIntroducedCommit,
  isMissingFromRegistry,
  shouldPublishVersion,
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
