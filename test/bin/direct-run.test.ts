import { spawnSync } from 'node:child_process';
import { mkdtempSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { describe, expect, it } from 'vitest';

import { isDirectRun } from '../../bin/direct-run.js';

describe('isDirectRun', () => {
  it('matches a symlinked entry path to the real module url', () => {
    const directory = mkdtempSync(path.join(tmpdir(), 'rdme-direct-run-'));
    const target = path.join(directory, 'publish.js');
    const link = path.join(directory, 'linked.js');
    symlinkSync(fileURLToPath(new URL('../../bin/publish.js', import.meta.url)), target);
    symlinkSync(target, link);

    expect(isDirectRun(pathToFileURL(target).href, link)).toBe(true);
    expect(isDirectRun(pathToFileURL(target).href, '')).toBe(false);
    expect(isDirectRun(pathToFileURL(target).href, path.join(directory, 'missing.js'))).toBe(false);
  });

  it('runs publish.js through a symlinked checkout instead of exiting 0', () => {
    const directory = mkdtempSync(path.join(tmpdir(), 'rdme-publish-link-'));
    const checkout = path.join(directory, 'rdme');
    symlinkSync(path.resolve('.'), checkout);

    const result = spawnSync(process.execPath, [path.join(checkout, 'bin/publish.js')], {
      encoding: 'utf8',
      env: { ...process.env, GITHUB_REF: 'refs/heads/topic' },
    });

    expect(result.status).toBe(1);
    expect(result.stderr).toContain('Refusing to publish from refs/heads/topic');
  });
});
