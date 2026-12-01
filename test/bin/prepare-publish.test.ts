import { describe, expect, it } from 'vitest';

import { changelogSection } from '../../bin/create-github-release.js';
import { findVersionIntroducedCommit, isMissingFromRegistry, shouldPublishVersion } from '../../bin/prepare-publish.js';
import { getPublishPlan } from '../../bin/publish.js';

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
