import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

import { releasePullRequestTitle } from '../../bin/set-release-pr-title.js';

describe('releasePullRequestTitle', () => {
  it('names the staged release with the version it will publish', () => {
    expect(releasePullRequestTitle('11.0.0')).toBe('build(release): v11.0.0');
    expect(releasePullRequestTitle('10.10.2')).toBe('build(release): v10.10.2');
  });

  it('follows a later bump of the same staged release', () => {
    expect(releasePullRequestTitle('11.0.0')).toBe('build(release): v11.0.0');
    expect(releasePullRequestTitle('11.1.0')).toBe('build(release): v11.1.0');
  });

  it('keeps a prerelease suffix on the version', () => {
    expect(releasePullRequestTitle('11.0.0-beta.1')).toBe('build(release): v11.0.0-beta.1');
  });

  it('accepts a version that already has a v prefix', () => {
    expect(releasePullRequestTitle('v11.1.0')).toBe('build(release): v11.1.0');
  });

  it('rejects a version that is not semver', () => {
    expect(() => releasePullRequestTitle('nope')).toThrow('Unable to parse version "nope"');
    expect(() => releasePullRequestTitle('')).toThrow('Unable to parse version');
  });
});

describe('set-release-pr-title', () => {
  it('fails before talking to GitHub when the pull request number is missing', () => {
    const env = { ...process.env };
    delete env.PR_NUMBER;

    const result = spawnSync(
      process.execPath,
      [fileURLToPath(new URL('../../bin/set-release-pr-title.js', import.meta.url))],
      {
        encoding: 'utf8',
        env,
      },
    );

    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('PR_NUMBER must be the release pull request number');
  });

  it('fails before talking to GitHub when the pull request number is not numeric', () => {
    const result = spawnSync(
      process.execPath,
      [fileURLToPath(new URL('../../bin/set-release-pr-title.js', import.meta.url))],
      {
        encoding: 'utf8',
        env: { ...process.env, PR_NUMBER: 'changeset-release/main' },
      },
    );

    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('PR_NUMBER must be the release pull request number');
  });
});
