import { describe, expect, it } from 'vitest';

import { parseGhaArgv } from '../../src/lib/parseGhaArgv.js';

describe('parseGhaArgv()', () => {
  it('strips double quotes from `--long=value` tokens', () => {
    expect(parseGhaArgv('openapi upload --key="secret"')).toStrictEqual(['openapi', 'upload', '--key=secret']);
  });

  it('strips single quotes from `--long=value` tokens', () => {
    expect(parseGhaArgv("openapi upload --key='secret'")).toStrictEqual(['openapi', 'upload', '--key=secret']);
  });

  it('leaves unquoted equals-form flags unchanged', () => {
    expect(parseGhaArgv('openapi upload --key=secret')).toStrictEqual(['openapi', 'upload', '--key=secret']);
  });

  it('keeps spaces inside a quoted flag value', () => {
    expect(parseGhaArgv('whoami --branch="name with spaces"')).toStrictEqual(['whoami', '--branch=name with spaces']);
  });

  it('does not change positional args or flags without `=`', () => {
    expect(parseGhaArgv('openapi upload ./spec.json --dry-run')).toStrictEqual([
      'openapi',
      'upload',
      './spec.json',
      '--dry-run',
    ]);
  });

  it('normalizes an empty quoted value to a bare equals suffix', () => {
    expect(parseGhaArgv('whoami --title=""')).toStrictEqual(['whoami', '--title=']);
  });

  it('preserves quotes that are part of the value', () => {
    expect(parseGhaArgv(`openapi upload ./openapi.yaml --title='"Hello"'`)).toStrictEqual([
      'openapi',
      'upload',
      './openapi.yaml',
      '--title="Hello"',
    ]);
  });
});
