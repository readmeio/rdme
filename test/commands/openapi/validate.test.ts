import type { OclifOutput } from '../../helpers/oclif.js';

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import nock from 'nock';
import OASNormalize from 'oas-normalize';
import prompts from 'prompts';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import Command from '../../../src/commands/openapi/validate.js';
import { gitMock } from '../../helpers/git-mock.js';
import { runCommand } from '../../helpers/oclif.js';

const { dnsLookup } = vi.hoisted(() => ({
  dnsLookup: vi.fn<() => Promise<{ address: string; family: number }[]>>(() =>
    Promise.resolve([{ address: '8.8.8.8', family: 4 }]),
  ),
}));

// `@apidevtools/json-schema-ref-parser` imports `lookup` as a named export from
// `node:dns/promises` when determining URL safety.
vi.mock(import('node:dns/promises'), async importOriginal => {
  const actual = await importOriginal();
  return {
    ...actual,
    lookup: dnsLookup as unknown as typeof actual.lookup,
    default: {
      ...actual.default,
      lookup: dnsLookup as unknown as typeof actual.lookup,
    },
  };
});

// `HTTPResolver` pins connections via a separate `undici` `fetch` + `Agent` dispatcher.
// That dispatcher bypasses `nock`. Route those requests through the global `fetch`.
vi.mock(import('undici'), async importOriginal => {
  const actual = await importOriginal();
  return {
    ...actual,
    fetch: ((input: unknown, init?: RequestInit & { dispatcher?: unknown }) => {
      if (init && 'dispatcher' in init) {
        const { dispatcher: _dispatcher, ...rest } = init;
        return globalThis.fetch(input as RequestInfo | URL, rest);
      }

      return globalThis.fetch(input as RequestInfo | URL, init);
    }) as unknown as typeof actual.fetch,
  };
});

function specDocument(ref: string) {
  return {
    openapi: '3.0.0',
    info: { title: 'Sandbox', version: '1.0.0' },
    paths: {
      '/pets': {
        get: {
          responses: {
            '200': {
              description: 'ok',
              content: {
                'application/json': {
                  schema: { $ref: ref },
                },
              },
            },
          },
        },
      },
    },
  };
}

function writeSpec(projectDir: string, ref: string) {
  const specDir = path.join(projectDir, 'specs');
  fs.mkdirSync(specDir, { recursive: true });
  fs.writeFileSync(path.join(specDir, 'openapi.json'), JSON.stringify(specDocument(ref)));
}

function writeSpecFile(specPath: string, ref: string) {
  fs.writeFileSync(specPath, JSON.stringify(specDocument(ref)));
}

describe('rdme openapi validate', () => {
  let run: (args?: string[]) => OclifOutput;
  let testWorkingDir: string;

  beforeAll(() => {
    run = runCommand(Command);
  });

  beforeEach(() => {
    testWorkingDir = process.cwd();
  });

  afterEach(() => {
    process.chdir(testWorkingDir);
  });

  it.each([
    ['Swagger 2.0', 'json', '2.0'],
    ['Swagger 2.0', 'yaml', '2.0'],
    ['OpenAPI 3.0', 'json', '3.0'],
    ['OpenAPI 3.0', 'yaml', '3.0'],
    ['OpenAPI 3.1', 'json', '3.1'],
    ['OpenAPI 3.1', 'yaml', '3.1'],
  ])('should support validating a %s definition (format: %s)', async (_, format, specVersion) => {
    const { result } = await run([require.resolve(`@readme/oas-examples/${specVersion}/${format}/petstore.${format}`)]);

    expect(result).toContain(
      `petstore.${format} is a valid ${specVersion === '2.0' ? 'Swagger' : 'OpenAPI'} API definition!`,
    );
  });

  it('should discover and upload an API definition if none is provided', async () => {
    const result = await run(['--working-directory', './test/__fixtures__/relative-ref-oas']);

    expect(result).toMatchSnapshot();
  });

  it('should use specified working directory', async () => {
    const result = await run(['petstore.json', '--working-directory', './test/__fixtures__/relative-ref-oas']);

    expect(result).toMatchSnapshot();
  });

  it('should use specified working directory (legacy flag)', async () => {
    const result = await run(['petstore.json', '--workingDirectory', './test/__fixtures__/relative-ref-oas']);

    expect(result).toMatchSnapshot();
  });

  it('should adhere to .gitignore in subdirectories', async () => {
    fs.copyFileSync(
      require.resolve('@readme/oas-examples/3.0/json/petstore-simple.json'),
      './test/__fixtures__/nested-gitignored-oas/nest/petstore-ignored.json',
    );

    const result = await run(['--working-directory', './test/__fixtures__/nested-gitignored-oas']);

    expect(result).toMatchSnapshot();
  });

  describe('error handling', () => {
    it('should throw an error if no API definition can be discovered', async () => {
      const result = await run(['--working-directory', './test/__fixtures__/docs/new-docs']);

      expect(result.error).toBeInstanceOf(Error);
      expect(result.error?.message).toContain("We couldn't find an OpenAPI or Swagger definition.");
      expect(result.error?.message).toContain('rdme openapi validate ./path/to/api/definition');
    });

    it('does not treat AsyncAPI upload support as OpenAPI validation', async () => {
      const spec = { asyncapi: '3.0.0', info: { title: 'Orders', version: '1.0.0' } };
      const { error } = await run([JSON.stringify(spec)]);

      expect(error?.message).toBe('Unknown file detected.');
    });

    it('should throw an error if invalid JSON is supplied', () => {
      return expect(run(['./test/__fixtures__/invalid-json/yikes.json'])).resolves.toMatchSnapshot();
    });

    it('should throw an error if an invalid OpenAPI 3.0 definition is supplied', () => {
      return expect(run(['./test/__fixtures__/invalid-oas.json'])).resolves.toMatchSnapshot();
    });

    it('should throw an error if an invalid OpenAPI 3.1 definition is supplied', () => {
      return expect(run(['./test/__fixtures__/invalid-oas-3.1.json'])).resolves.toMatchSnapshot();
    });

    it('should throw an error if an invalid Swagger definition is supplied', () => {
      return expect(run(['./test/__fixtures__/invalid-swagger.json'])).resolves.toMatchSnapshot();
    });

    it('should throw an error if converting the definition fails', async () => {
      vi.spyOn(OASNormalize.prototype, 'convert').mockRejectedValue(new Error('cannot convert this definition'));
      const spec = require.resolve('@readme/oas-examples/3.0/json/petstore.json');

      try {
        const result = await run([spec]);

        expect(result.error).toBeInstanceOf(Error);
        expect(result.error?.message).toBe('cannot convert this definition');
      } finally {
        vi.restoreAllMocks();
      }
    });

    it('should throw an error if an invalid API definition has many errors', () => {
      return expect(run(['./test/__fixtures__/very-invalid-oas.json'])).resolves.toMatchSnapshot();
    });
  });

  describe('filesystem $ref sandbox', () => {
    const secretMarker = 'rdme-sandbox-secret-do-not-leak';

    function schemaDocument() {
      return {
        type: 'object',
        description: secretMarker,
        properties: { name: { type: 'string' } },
      };
    }

    it('resolves a $ref that stays inside the working directory', async () => {
      const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rdme-ref-inside-'));
      const project = path.join(root, 'project');
      const sharedDir = path.join(project, 'shared');
      fs.mkdirSync(sharedDir, { recursive: true });
      fs.writeFileSync(path.join(sharedDir, 'schema.json'), JSON.stringify(schemaDocument()));
      writeSpec(project, '../shared/schema.json');

      try {
        const result = await run(['specs/openapi.json', '--working-directory', project]);

        expect(result.error).toBeUndefined();
        expect(result.result).toContain('specs/openapi.json is a valid OpenAPI API definition!');
      } finally {
        fs.rmSync(root, { recursive: true, force: true });
      }
    });

    it.each(['parent path', 'absolute path', 'file URL'])(
      'refuses a $ref via a %s outside the working directory',
      async kind => {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rdme-ref-outside-'));
        const project = path.join(root, 'project');
        const outsideDir = path.join(root, 'outside');
        fs.mkdirSync(outsideDir, { recursive: true });
        const secretPath = path.join(outsideDir, 'secret.json');
        const ref =
          kind === 'parent path'
            ? path.relative(path.join(project, 'specs'), secretPath)
            : kind === 'file URL'
              ? `file://${secretPath}`
              : secretPath;
        fs.writeFileSync(secretPath, JSON.stringify(schemaDocument()));
        writeSpec(project, ref);

        try {
          const result = await run(['specs/openapi.json', '--working-directory', project]);

          expect(result.error).toBeInstanceOf(Error);
          expect(result.error?.message).toContain('outside the allowed directory');
          expect(result.error?.message).not.toContain(secretMarker);
        } finally {
          fs.rmSync(root, { recursive: true, force: true });
        }
      },
    );

    it('jails a spec outside the working directory to that spec directory', async () => {
      const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rdme-ref-external-'));
      const project = path.join(root, 'project');
      const specPath = path.join(root, 'openapi.json');
      const escapedPath = path.join(path.dirname(root), `${path.basename(root)}-escaped.json`);
      fs.mkdirSync(project, { recursive: true });
      fs.writeFileSync(
        path.join(root, 'schema.json'),
        JSON.stringify({ type: 'object', properties: { name: { type: 'string' } } }),
      );
      fs.writeFileSync(escapedPath, JSON.stringify(schemaDocument()));
      writeSpecFile(specPath, 'schema.json');

      try {
        const allowed = await run([specPath, '--working-directory', project]);

        expect(allowed.error).toBeUndefined();
        expect(allowed.result).toContain(`${specPath} is a valid OpenAPI API definition!`);

        writeSpecFile(specPath, escapedPath);
        const refused = await run([specPath, '--working-directory', project]);

        expect(refused.error).toBeInstanceOf(Error);
        expect(refused.error?.message).toContain('outside the allowed directory');
        expect(refused.error?.message).not.toContain(secretMarker);
      } finally {
        fs.rmSync(root, { recursive: true, force: true });
        fs.rmSync(escapedPath, { force: true });
      }
    });

    it('does not read local files from a $ref in a remote definition', async () => {
      const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rdme-ref-url-'));
      const secretPath = path.join(root, 'secret.json');
      fs.writeFileSync(secretPath, JSON.stringify(schemaDocument()));
      const spec = {
        openapi: '3.0.0',
        info: { title: 'Remote', version: '1.0.0' },
        paths: {
          '/pets': {
            get: {
              responses: {
                '200': {
                  description: 'ok',
                  content: {
                    'application/json': {
                      schema: { $ref: secretPath },
                    },
                  },
                },
              },
            },
          },
        },
      };
      const scope = nock('https://example.com').get('/openapi.json').reply(200, spec);

      try {
        const result = await run(['https://example.com/openapi.json']);

        expect(scope.isDone()).toBe(true);
        expect(result.error).toBeInstanceOf(Error);
        expect(result.error?.message).toMatch(
          /filesystem references require a root directory|outside the allowed directory/,
        );
        expect(result.error?.message).not.toContain(secretMarker);
      } finally {
        nock.cleanAll();
        fs.rmSync(root, { recursive: true, force: true });
      }
    });
  });

  describe('CI tests', () => {
    beforeEach(() => {
      vi.stubEnv('TEST_RDME_CI', 'true');
    });

    afterEach(() => {
      vi.unstubAllEnvs();
    });

    it('should successfully validate prompt and not run GHA onboarding', async () => {
      vi.stubEnv('TEST_RDME_CREATEGHA', 'true');
      const spec = 'test/__fixtures__/petstore-simple-weird-version.json';

      await expect(run([spec])).resolves.toMatchSnapshot();
    });

    it('should fail if user attempts to pass `--github` flag in CI environment', async () => {
      const spec = 'test/__fixtures__/petstore-simple-weird-version.json';

      await expect(run([spec, '--github'])).resolves.toMatchSnapshot();
    });

    it('should refuse to pick among multiple discovered API definitions', async () => {
      const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'rdme-multi-oas-'));
      const spec = require.resolve('@readme/oas-examples/3.0/json/petstore.json');
      fs.copyFileSync(spec, path.join(tmpDir, 'one.json'));
      fs.copyFileSync(spec, path.join(tmpDir, 'two.json'));

      try {
        const result = await run(['--working-directory', tmpDir]);

        expect(result.error).toBeInstanceOf(Error);
        expect(result.error?.message).toBe('Multiple API definitions found in current directory. Please specify file.');
      } finally {
        fs.rmSync(tmpDir, { recursive: true, force: true });
      }
    });
  });

  describe('GHA onboarding E2E tests', () => {
    let yamlOutput: string;

    beforeEach(() => {
      gitMock.before((fileName, data: string) => {
        yamlOutput = data;
      });
    });

    afterEach(() => {
      gitMock.after();
    });

    it('should create GHA workflow if user passes in spec via prompts', async () => {
      const spec = 'test/__fixtures__/petstore-simple-weird-version.json';
      const fileName = 'validate-test-file';
      prompts.inject([spec, true, 'validate-test-branch', fileName]);

      await expect(run()).resolves.toMatchSnapshot();
      expect(yamlOutput).toMatchSnapshot();
      expect(fs.writeFileSync).toHaveBeenCalledWith(`.github/workflows/${fileName}.yml`, expect.any(String));
    });

    it('should create GHA workflow if user passes in spec via opt', async () => {
      const spec = 'test/__fixtures__/petstore-simple-weird-version.json';
      const fileName = 'validate-test-opt-spec-file';
      prompts.inject([true, 'validate-test-opt-spec-branch', fileName]);

      await expect(run([spec])).resolves.toMatchSnapshot();

      expect(yamlOutput).toMatchSnapshot();
      expect(fs.writeFileSync).toHaveBeenCalledWith(`.github/workflows/${fileName}.yml`, expect.any(String));
    });

    it('should create GHA workflow if user passes in spec via opt (including working directory)', async () => {
      const spec = 'petstore.json';
      const fileName = 'validate-test-opt-spec-workdir-file';
      prompts.inject([true, 'validate-test-opt-spec-github-branch', fileName]);

      await expect(
        run([spec, '--working-directory', './test/__fixtures__/relative-ref-oas']),
      ).resolves.toMatchSnapshot();

      expect(yamlOutput).toMatchSnapshot();
      expect(fs.writeFileSync).toHaveBeenCalledWith(`.github/workflows/${fileName}.yml`, expect.any(String));
    });

    it('should create GHA workflow if user passes in spec via opt (github flag enabled)', async () => {
      const spec = 'test/__fixtures__/petstore-simple-weird-version.json';
      const fileName = 'validate-test-opt-spec-github-file';
      prompts.inject(['validate-test-opt-spec-github-branch', fileName]);

      await expect(run([spec, '--github'])).resolves.toMatchSnapshot();

      expect(yamlOutput).toMatchSnapshot();
      expect(fs.writeFileSync).toHaveBeenCalledWith(`.github/workflows/${fileName}.yml`, expect.any(String));
    });

    it('should reject if user says no to creating GHA workflow', () => {
      const spec = 'test/__fixtures__/petstore-simple-weird-version.json';
      prompts.inject([spec, false]);
      return expect(run()).resolves.toMatchSnapshot();
    });
  });
});
