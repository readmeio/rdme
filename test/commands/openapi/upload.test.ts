import type { OclifOutput } from '../../helpers/oclif.js';

import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import { dump as dumpYAML, load as loadYAML } from 'js-yaml';
import nock from 'nock';
import prompts from 'prompts';
import slugify from 'slugify';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import Command from '../../../src/commands/openapi/upload.js';
import configstore from '../../../src/lib/configstore.js';
import petstore from '../../__fixtures__/petstore-simple-weird-version.json' with { type: 'json' };
import { getAPIv2Mock, getAPIv2MockForGHA } from '../../helpers/get-api-mock.js';
import { githubActionsEnv } from '../../helpers/git-mock.js';
import { runCommand } from '../../helpers/oclif.js';

const { dnsLookup, promptSpy } = vi.hoisted(() => ({
  dnsLookup: vi.fn<() => Promise<{ address: string; family: number }[]>>(() =>
    Promise.resolve([{ address: '93.184.216.34', family: 4 }]),
  ),
  promptSpy: vi.fn(),
}));

// Pass-through spy so tests can assert on prompt messages (`prompts.inject` bypasses rendering,
// so prompt text is otherwise unobservable in captured output).
vi.mock(import('../../../src/lib/promptWrapper.js'), async importOriginal => {
  const actual = await importOriginal();
  return {
    ...actual,
    default: ((...args: Parameters<typeof actual.default>) => {
      promptSpy(...args);
      return actual.default(...args);
    }) as typeof actual.default,
  };
});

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
// That dispatcher bypasses `nock` and will attempt a real TCP connect to whatever DNS
// returned (here, our mocked public IP).
//
// Route those requests through the global `fetch` (no dispatcher) so `nock` can intercept.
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

const key = 'rdme_123';
const branch = '1.0.0';
const filename = 'test/__fixtures__/petstore-simple-weird-version.json';
const yamlFile = 'test/__fixtures__/postman/petstore.collection.yaml';
const fileUrl = 'https://example.com/openapi.json';
const slugifiedFilename = slugify.default(filename);
const slugifiedYamlFile = slugify.default(yamlFile);

function dataChannel(allOf: object[]) {
  return { messages: { event: { payload: { allOf } } } };
}

function uploadedSchema(body: string) {
  return body.split('\r\n\r\n')[1].split('\r\n--')[0];
}

describe('rdme openapi upload', () => {
  let run: (args?: string[]) => OclifOutput;

  beforeAll(() => {
    run = runCommand(Command);
  });

  describe('flag error handling', () => {
    it('should throw if an error if both `--branch` and `--useSpecVersion` flags are passed', async () => {
      const result = await run(['--useSpecVersion', '--branch', branch, filename, '--key', key]);

      expect(result).toMatchSnapshot();
    });

    it('should throw if an error if both `--slug` and `--legacy-id` flags are passed', async () => {
      const customSlug = 'custom-slug';
      const legacyId = '1234567890';
      const result = await run(['--slug', customSlug, '--legacy-id', legacyId, filename, '--key', key]);

      expect(result).toMatchSnapshot();
    });

    it('should throw if `--timeout` is less than one second', async () => {
      const result = await run([filename, '--key', key, '--timeout', '0']);

      expect(result.error?.message).toContain('Expected an integer greater than or equal to 1 but received: 0');
    });

    it('should throw if `--timeout` is more than one hour', async () => {
      const result = await run([filename, '--key', key, '--timeout', '3601']);

      expect(result.error?.message).toContain('Expected an integer less than or equal to 3600 but received: 3601');
    });

    describe('API key validation', () => {
      it('should error when `--key` is empty', async () => {
        const result = await run(['--branch', branch, filename, '--key', '']);

        expect(result.error?.message).toContain('No project API key was specified.');
      });

      it('should error when `--key` is whitespace-only', async () => {
        const result = await run(['--branch', branch, filename, '--key', '   ']);

        expect(result.error?.message).toContain('No project API key was specified.');
      });

      describe('in CI without env or configstore key', () => {
        const originalGet = configstore.get.bind(configstore);

        beforeEach(() => {
          vi.stubEnv('TEST_RDME_CI', 'true');
          vi.stubEnv('RDME_API_KEY', '');
          vi.stubEnv('README_API_KEY', '');
          vi.spyOn(configstore, 'get').mockImplementation((storeKey: string) => {
            if (storeKey === 'apiKey') return;
            return originalGet(storeKey);
          });
        });

        afterEach(() => {
          vi.unstubAllEnvs();
          vi.restoreAllMocks();
        });

        it('should error with guidance when no API key is available', async () => {
          const result = await run(['--branch', branch, filename]);

          expect(result.error?.message).toMatchInlineSnapshot(
            `"No project API key was provided. Please provide one with \`--key\` or the \`RDME_API_KEY\` or \`README_API_KEY\` environment variables."`,
          );
        });
      });
    });
  });

  describe('AsyncAPI', () => {
    let directory: string;
    const definition = { asyncapi: '3.0.0', info: { title: 'Orders', version: branch } };

    beforeEach(async () => {
      directory = await fs.mkdtemp(path.join(os.tmpdir(), 'rdme-asyncapi-'));
    });

    afterEach(async () => {
      await fs.rm(directory, { recursive: true });
    });

    it('uploads a single JSON definition with the requested title and version branch', async () => {
      const file = path.join(directory, 'orders.json');
      await fs.writeFile(file, JSON.stringify(definition));
      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [] })
        .post(`/branches/${branch}/apis`, body => {
          expect(JSON.parse(uploadedSchema(body))).toStrictEqual({
            asyncapi: '3.0.0',
            info: { title: 'Events', version: branch },
          });

          return true;
        })
        .reply(200, { data: { upload: { status: 'done' }, uri: `/branches/${branch}/apis/orders.json` } });

      const { error } = await run([file, '--key', key, '--slug', 'orders', '--title', 'Events', '--useSpecVersion']);

      expect(error).toBeUndefined();

      mock.done();
    });

    it.each(['order', '', 'channel'])('preserves channel references for shared message key %j', async messageKey => {
      const file = path.join(directory, 'orders.yaml');
      const operations = {
        sendEvent: { action: 'send', channel: { $ref: '#/channels/channel' } },
        sendOrder: {
          action: 'send',
          channel: { $ref: '#/channels/orders' },
          messages: [{ $ref: `#/channels/orders/messages/${messageKey}` }],
        },
      };
      const server = { host: 'example.com', protocol: 'amqp' };
      const servers = { live: { $ref: '#/components/servers/main' } };
      const external = { $ref: `./messages.yaml#/channels/orders/messages/${messageKey}` };
      const schema = { $ref: './messages.yaml#/channels/data/messages/event/payload/allOf/1' };
      const sharedChannel = { $ref: './messages.yaml#/channels/channel' };
      const channels = {
        a: sharedChannel,
        channel: { ...sharedChannel },
        data: dataChannel([schema, { ...schema }]),
        audit: { messages: { m: external } },
        orders: { messages: { [messageKey]: { ...external } }, servers: [{ $ref: '#/servers/live' }] },
      };
      const components = { servers: { main: { $ref: './server.json' } } };
      await fs.writeFile(file, dumpYAML({ ...definition, channels, operations, servers, components }));
      await fs.writeFile(path.join(directory, 'server.json'), JSON.stringify(server));
      await fs.writeFile(
        path.join(directory, 'messages.yaml'),
        dumpYAML({
          channels: {
            channel: { address: 'events' },
            orders: { messages: { [messageKey]: { payload: { type: 'string' } } } },
            data: dataChannel([{}, { type: 'object' }]),
          },
        }),
      );
      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get('/branches/stable/apis')
        .reply(200, { data: [] })
        .post('/branches/stable/apis', body => {
          expect(loadYAML(uploadedSchema(body))).toStrictEqual({
            ...definition,
            operations,
            servers,
            channels: {
              a: { address: 'events' },
              channel: { $ref: '#/channels/a' },
              data: dataChannel([{ type: 'object' }, { $ref: '#/channels/data/messages/event/payload/allOf/0' }]),
              audit: { messages: { m: { payload: { type: 'string' } } } },
              orders: {
                messages: { [messageKey]: { $ref: '#/channels/audit/messages/m' } },
                servers: channels.orders.servers,
              },
            },
            components: { servers: { main: server } },
          });

          return true;
        })
        .reply(200, { data: { upload: { status: 'done' }, uri: '/branches/stable/apis/orders.yaml' } });

      const { error, stderr } = await run([file, '--key', key, '--confirm-overwrite']);

      expect(error).toBeUndefined();
      expect(stderr).toContain('This AsyncAPI file');

      mock.done();
    });

    it('rejects AsyncAPI references outside the allowed directory', async () => {
      const nested = path.join(directory, 'nested');
      await fs.mkdir(nested);
      await fs.writeFile(path.join(directory, 'outside.yaml'), 'address: private');
      const file = path.join(nested, 'orders.json');
      await fs.writeFile(file, JSON.stringify({ ...definition, channels: { orders: { $ref: '../outside.yaml' } } }));

      const { error } = await run([file, '--key', key]);

      expect(error?.message).toContain('outside the allowed directory');
    });

    it.each([
      [{}, 'Unknown file detected.'],
      [{ asyncapi: '3.0.0' }, 'info.version'],
      [{ ...definition, channels: { orders: { $ref: './missing.yaml' } } }, 'missing.yaml'],
    ] as const)('rejects %j before uploading', async (schema, message) => {
      const file = path.join(directory, 'invalid.json');
      await fs.writeFile(file, JSON.stringify(schema));

      const { error } = await run([file, '--key', key]);

      expect(error?.message).toContain(message);
    });
  });

  describe('given that the API definition is a local file', () => {
    it('should create a new JSON API definition in ReadMe', async () => {
      prompts.inject([true]);
      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [] })
        .post(
          `/branches/${branch}/apis`,
          body =>
            body.match(`form-data; name="schema"; filename="${slugifiedFilename}"\r\nContent-Type: application/json`) &&
            // asserts that we're sending JSON
            body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
        )
        .reply(200, {
          data: {
            upload: { status: 'done' },
            uri: `/branches/${branch}/apis/${slugifiedFilename}`,
          },
        });

      const result = await run(['--branch', branch, filename, '--key', key]);

      expect(result).toMatchSnapshot();

      mock.done();
    });

    it('should create a new JSON API definition in ReadMe with deprecated `--version` flag', async () => {
      prompts.inject([true]);
      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [] })
        .post(
          `/branches/${branch}/apis`,
          body =>
            body.match(`form-data; name="schema"; filename="${slugifiedFilename}"\r\nContent-Type: application/json`) &&
            // asserts that we're sending JSON
            body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
        )
        .reply(200, {
          data: {
            upload: { status: 'done' },
            uri: `/branches/${branch}/apis/${slugifiedFilename}`,
          },
        });

      const result = await run(['--version', branch, filename, '--key', key]);

      expect(result).toMatchSnapshot();

      mock.done();
    });

    it('should create a new YAML API definition in ReadMe', async () => {
      prompts.inject([true]);
      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [] })
        .post(`/branches/${branch}/apis`, body =>
          body.match(`form-data; name="schema"; filename="${slugifiedYamlFile}"\r\nContent-Type: application/x-yaml`),
        )
        .reply(200, {
          data: {
            upload: { status: 'done' },
            uri: `/branches/${branch}/apis/${slugifiedYamlFile}`,
          },
        });

      const result = await run(['--branch', branch, yamlFile, '--key', key]);

      expect(result).toMatchSnapshot();

      mock.done();
    });

    it('should update an existing API definition in ReadMe', async () => {
      prompts.inject([true]);

      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [{ filename: slugifiedFilename }] })
        .put(
          `/branches/1.0.0/apis/${slugifiedFilename}`,
          body =>
            body.match(`form-data; name="schema"; filename="${slugifiedFilename}"\r\nContent-Type: application/json`) &&
            // asserts that we're sending JSON
            body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
        )
        .reply(200, {
          data: {
            upload: { status: 'done' },
            uri: `/branches/${branch}/apis/${slugifiedFilename}`,
          },
        });

      const result = await run(['--branch', branch, filename, '--key', key]);

      expect(result).toMatchSnapshot();

      mock.done();
    });

    it('should handle upload failures', async () => {
      prompts.inject([true]);

      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [] })
        .post(
          `/branches/${branch}/apis`,
          body =>
            body.match(`form-data; name="schema"; filename="${slugifiedFilename}"\r\nContent-Type: application/json`) &&
            // asserts that we're sending JSON
            body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
        )
        .reply(200, {
          data: {
            upload: { status: 'failed' },
            uri: `/branches/${branch}/apis/${slugifiedFilename}`,
          },
        });

      const result = await run(['--branch', branch, filename, '--key', key]);

      expect(result).toMatchSnapshot();

      mock.done();
    });

    describe('nested path create confirmation (CX-2743)', () => {
      it('should abort if the user declines the nested path prompt', async () => {
        prompts.inject([false]);
        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, { data: [] });

        const result = await run(['--branch', branch, filename, '--key', key]);

        expect(result).toMatchSnapshot();

        mock.done();
      });

      it('should create a new API definition without prompting when `--confirm-overwrite` is passed', async () => {
        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, { data: [] })
          .post(
            `/branches/${branch}/apis`,
            body =>
              body.match(
                `form-data; name="schema"; filename="${slugifiedFilename}"\r\nContent-Type: application/json`,
              ) && body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
          )
          .reply(200, {
            data: {
              upload: { status: 'done' },
              uri: `/branches/${branch}/apis/${slugifiedFilename}`,
            },
          });

        const result = await run(['--branch', branch, filename, '--key', key, '--confirm-overwrite']);

        expect(result).toMatchSnapshot();

        mock.done();
      });
    });

    it('should abort if the user declines overwriting an existing API definition', async () => {
      prompts.inject([false]);
      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [{ filename: slugifiedFilename }] });

      const result = await run(['--branch', branch, filename, '--key', key, '--slug', slugifiedFilename]);

      expect(result.error).toBeInstanceOf(Error);
      expect(result.error?.message).toBe('Aborting, no changes were made.');

      mock.done();
    });

    it('should throw when the upload response is missing a status and URI', async () => {
      prompts.inject([true]);
      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [] })
        .post(`/branches/${branch}/apis`)
        .reply(200, { data: {} });

      const result = await run(['--branch', branch, filename, '--key', key]);

      expect(result.error?.message).toContain('unexpected error');

      mock.done();
    });

    it('should fail the spinner when the upload request is rejected', async () => {
      prompts.inject([true]);
      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [] })
        .post(`/branches/${branch}/apis`)
        .reply(400, { title: 'Bad request', detail: 'upload exploded' });

      const result = await run(['--branch', branch, filename, '--key', key]);

      expect(result.error).toBeDefined();
      expect(result.error?.message).toContain('Bad request');

      mock.done();
    });

    it('should label nested Swagger files in the slug warning', async () => {
      const swaggerPath = require.resolve('@readme/oas-examples/2.0/json/petstore.json');
      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [] });

      const result = await run(['--branch', branch, swaggerPath, '--key', key, '--dry-run']);

      expect(result.error).toBeUndefined();
      expect(result.stderr).toContain('This Swagger file is located in a subfolder');

      mock.done();
    });

    describe('and the `--slug` flag is passed', () => {
      it('should use the provided slug (no file extension) as the filename', async () => {
        const customSlug = 'custom-slug';
        const customSlugWithExtension = `${customSlug}.json`;
        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, { data: [] })
          .post(
            `/branches/${branch}/apis`,
            body =>
              body.match(
                `form-data; name="schema"; filename="${customSlugWithExtension}"\r\nContent-Type: application/json`,
              ) &&
              // asserts that we're sending JSON
              body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
          )
          .reply(200, {
            data: {
              upload: { status: 'done' },
              uri: `/branches/${branch}/apis/${customSlugWithExtension}`,
            },
          });

        const result = await run(['--branch', branch, filename, '--key', key, '--slug', customSlug]);

        expect(result).toMatchSnapshot();

        mock.done();
      });

      it('should use the provided slug (includes file extension) as the filename', async () => {
        const customSlug = 'custom-slug.json';
        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, { data: [] })
          .post(
            `/branches/${branch}/apis`,
            body =>
              body.match(`form-data; name="schema"; filename="${customSlug}"`) &&
              // asserts that we're sending JSON
              body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
          )
          .reply(200, {
            data: {
              upload: { status: 'done' },
              uri: `/branches/${branch}/apis/${customSlug}`,
            },
          });

        const result = await run(['--branch', branch, filename, '--key', key, '--slug', customSlug]);

        expect(result).toMatchSnapshot();

        mock.done();
      });

      it('should emit a warning if an object ID is passed and no legacy match is found', async () => {
        const customSlug = '687855c3600c6e14c79a94cb';
        const customSlugWithExtension = `${customSlug}.json`;
        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, { data: [] })
          .post(
            `/branches/${branch}/apis`,
            body =>
              body.match(
                `form-data; name="schema"; filename="${customSlugWithExtension}"\r\nContent-Type: application/json`,
              ) &&
              // asserts that we're sending JSON
              body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
          )
          .reply(200, {
            data: {
              upload: { status: 'done' },
              uri: `/branches/${branch}/apis/${customSlugWithExtension}`,
            },
          });

        const result = await run(['--branch', branch, filename, '--key', key, '--slug', customSlug]);

        expect(result).toMatchSnapshot();

        mock.done();
      });

      it('should prompt the user before updating if an object ID is passed and a legacy match is found', async () => {
        prompts.inject([true]);
        const customSlug = '687855c3600c6e14c79a94cb';
        const existingFilename = 'legacy-spec.json';
        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, { data: [{ legacy_id: customSlug, filename: existingFilename }] })
          .put(
            `/branches/${branch}/apis/${existingFilename}`,
            body =>
              body.match(
                `form-data; name="schema"; filename="${existingFilename}"\r\nContent-Type: application/json`,
              ) &&
              // asserts that we're sending JSON
              body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
          )
          .reply(200, {
            data: {
              upload: { status: 'done' },
              uri: `/branches/${branch}/apis/${existingFilename}`,
            },
          });

        const result = await run(['--branch', branch, filename, '--key', key, '--slug', customSlug]);

        expect(result).toMatchSnapshot();

        mock.done();
      });

      it('should exit if an object ID is passed and a legacy match is found but the user declines the prompt', async () => {
        prompts.inject([false]);
        const customSlug = '687855c3600c6e14c79a94cb';
        const existingFilename = 'legacy-spec.json';
        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, { data: [{ legacy_id: customSlug, filename: existingFilename }] });

        const result = await run(['--branch', branch, filename, '--key', key, '--slug', customSlug]);

        expect(result).toMatchSnapshot();

        mock.done();
      });

      it('should handle a slug with an invalid file extension', async () => {
        const customSlug = 'custom-slug.yikes';

        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, { data: [] });

        const result = await run(['--branch', branch, filename, '--key', key, '--slug', customSlug]);

        expect(result).toMatchSnapshot();

        mock.done();
      });

      it('should handle a slug with a valid but mismatching file extension (.yml slug, JSON file)', async () => {
        prompts.inject([true]);
        const customSlug = 'custom-slug.yml';

        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, { data: [{ filename: customSlug }] })
          .put(
            `/branches/${branch}/apis/${customSlug}`,
            body =>
              body.match(`form-data; name="schema"; filename="${customSlug}"\r\nContent-Type: application/x-yaml`) &&
              // asserts that we're sending YAML
              body.match(
                `title: Single Path\n  description: This is a slimmed down single path version of the Petstore definition.`,
              ),
          )
          .reply(200, {
            data: {
              upload: { status: 'done' },
              uri: `/branches/${branch}/apis/${customSlug}`,
            },
          });

        const result = await run(['--branch', branch, filename, '--key', key, '--slug', customSlug]);

        expect(result).toMatchSnapshot();

        mock.done();
      });

      it('should handle a slug with a valid but mismatching file extension (.json slug, YAML file)', async () => {
        prompts.inject([true]);
        const customSlug = 'custom-slug.json';

        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, { data: [{ filename: customSlug }] })
          .put(
            `/branches/${branch}/apis/${customSlug}`,
            body =>
              body.match(`form-data; name="schema"; filename="${customSlug}"\r\nContent-Type: application/json`) &&
              // asserts that we're sending JSON
              body.match(
                `{"openapi":"3.0.0","info":{"title":"Swagger Petstore","description":"This is a sample server Petstore server.`,
              ),
          )
          .reply(200, {
            data: {
              upload: { status: 'done' },
              uri: `/branches/${branch}/apis/${customSlug}`,
            },
          });

        const result = await run(['--branch', branch, yamlFile, '--key', key, '--slug', customSlug]);

        expect(result).toMatchSnapshot();

        mock.done();
      });
    });

    describe('and the upload status initially is a pending state', () => {
      it('should poll the API until the upload is complete', async () => {
        prompts.inject([true]);
        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, { data: [] })
          .post(
            `/branches/${branch}/apis`,
            body =>
              body.match(
                `form-data; name="schema"; filename="${slugifiedFilename}"\r\nContent-Type: application/json`,
              ) &&
              // asserts that we're sending JSON
              body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
          )
          .reply(200, {
            data: {
              upload: { status: 'pending' },
              uri: `/branches/${branch}/apis/${slugifiedFilename}`,
            },
          })
          .get(`/branches/${branch}/apis/${slugifiedFilename}`)
          .times(9)
          .reply(200, {
            data: {
              upload: { status: 'pending' },
              uri: `/branches/${branch}/apis/${slugifiedFilename}`,
            },
          })
          .get(`/branches/${branch}/apis/${slugifiedFilename}`)
          .reply(200, {
            data: {
              upload: { status: 'done' },
              uri: `/branches/${branch}/apis/${slugifiedFilename}`,
            },
          });

        const result = await run(['--branch', branch, filename, '--key', key]);

        expect(result).toMatchSnapshot();

        mock.done();
      });

      it('should poll the API until the update is complete', async () => {
        prompts.inject([true]);

        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, { data: [{ filename: slugifiedFilename }] })
          .put(
            `/branches/1.0.0/apis/${slugifiedFilename}`,
            body =>
              body.match(
                `form-data; name="schema"; filename="${slugifiedFilename}"\r\nContent-Type: application/json`,
              ) &&
              // asserts that we're sending JSON
              body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
          )
          .reply(200, {
            data: {
              upload: { status: 'pending_update' },
              uri: `/branches/${branch}/apis/${slugifiedFilename}`,
            },
          })
          .get(`/branches/${branch}/apis/${slugifiedFilename}`)
          .times(4)
          .reply(200, {
            data: {
              upload: { status: 'pending_update' },
              uri: `/branches/${branch}/apis/${slugifiedFilename}`,
            },
          })
          .get(`/branches/${branch}/apis/${slugifiedFilename}`)
          .reply(200, {
            data: {
              upload: { status: 'done' },
              uri: `/branches/${branch}/apis/${slugifiedFilename}`,
            },
          });

        const result = await run(['--branch', branch, filename, '--key', key]);

        expect(result).toMatchSnapshot();

        mock.done();
      });

      it('should poll the API and handle a pending result when the polling window ends', async () => {
        prompts.inject([true]);
        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, { data: [] })
          .post(
            `/branches/${branch}/apis`,
            body =>
              body.match(
                `form-data; name="schema"; filename="${slugifiedFilename}"\r\nContent-Type: application/json`,
              ) &&
              // asserts that we're sending JSON
              body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
          )
          .reply(200, {
            data: {
              upload: { status: 'pending' },
              uri: `/branches/${branch}/apis/${slugifiedFilename}`,
            },
          })
          .get(`/branches/${branch}/apis/${slugifiedFilename}`)
          .times(28)
          .reply(200, {
            data: {
              upload: { status: 'pending' },
              uri: `/branches/${branch}/apis/${slugifiedFilename}`,
            },
          });

        const result = await run(['--branch', branch, filename, '--key', key]);

        expect(result.error).toBeUndefined();
        expect(result.result).toStrictEqual({
          status: 'pending',
          uri: `/branches/${branch}/apis/${slugifiedFilename}`,
        });
        expect(result).toMatchSnapshot();

        mock.done();
      });

      it('should use a custom polling timeout', async () => {
        prompts.inject([true]);
        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, { data: [] })
          .post(
            `/branches/${branch}/apis`,
            body =>
              body.match(
                `form-data; name="schema"; filename="${slugifiedFilename}"\r\nContent-Type: application/json`,
              ) &&
              // asserts that we're sending JSON
              body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
          )
          .reply(200, {
            data: {
              upload: { status: 'pending' },
              uri: `/branches/${branch}/apis/${slugifiedFilename}`,
            },
          })
          .get(`/branches/${branch}/apis/${slugifiedFilename}`)
          .times(2)
          .reply(200, {
            data: {
              upload: { status: 'pending' },
              uri: `/branches/${branch}/apis/${slugifiedFilename}`,
            },
          });

        const result = await run(['--branch', branch, filename, '--key', key, '--timeout', '3']);

        expect(result.error).toBeUndefined();
        expect(result.result).toStrictEqual({
          status: 'pending',
          uri: `/branches/${branch}/apis/${slugifiedFilename}`,
        });

        mock.done();
      });

      it('should poll the API and handle a pending update result when the polling window ends', async () => {
        prompts.inject([true]);
        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, { data: [{ filename: slugifiedFilename }] })
          .put(
            `/branches/${branch}/apis/${slugifiedFilename}`,
            body =>
              body.match(
                `form-data; name="schema"; filename="${slugifiedFilename}"\r\nContent-Type: application/json`,
              ) &&
              // asserts that we're sending JSON
              body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
          )
          .reply(200, {
            data: {
              upload: { status: 'pending_update' },
              uri: `/branches/${branch}/apis/${slugifiedFilename}`,
            },
          })
          .get(`/branches/${branch}/apis/${slugifiedFilename}`)
          .times(28)
          .reply(200, {
            data: {
              upload: { status: 'pending_update' },
              uri: `/branches/${branch}/apis/${slugifiedFilename}`,
            },
          });

        const result = await run(['--branch', branch, filename, '--key', key]);

        expect(result.error).toBeUndefined();
        expect(result.result).toStrictEqual({
          status: 'pending_update',
          uri: `/branches/${branch}/apis/${slugifiedFilename}`,
        });
        expect(result).toMatchSnapshot();

        mock.done();
      });

      it('should poll the API once and handle a failure state with a 4xx', async () => {
        prompts.inject([true]);
        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, { data: [] })
          .post(
            `/branches/${branch}/apis`,
            body =>
              body.match(
                `form-data; name="schema"; filename="${slugifiedFilename}"\r\nContent-Type: application/json`,
              ) &&
              // asserts that we're sending JSON
              body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
          )
          .reply(200, {
            data: {
              upload: { status: 'pending' },
              uri: `/branches/${branch}/apis/${slugifiedFilename}`,
            },
          })
          .get(`/branches/${branch}/apis/${slugifiedFilename}`)
          .reply(400);

        const result = await run(['--branch', branch, filename, '--key', key]);

        expect(result).toMatchSnapshot();

        mock.done();
      });

      it('should poll the API once and handle an unexpected state with a 2xx', async () => {
        prompts.inject([true]);
        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, { data: [] })
          .post(
            `/branches/${branch}/apis`,
            body =>
              body.match(
                `form-data; name="schema"; filename="${slugifiedFilename}"\r\nContent-Type: application/json`,
              ) &&
              // asserts that we're sending JSON
              body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
          )
          .reply(200, {
            data: {
              upload: { status: 'pending' },
              uri: `/branches/${branch}/apis/${slugifiedFilename}`,
            },
          })
          .get(`/branches/${branch}/apis/${slugifiedFilename}`)
          .reply(200, {
            data: {
              upload: {
                status: 'failed',
                reason: 'The API definition has validation errors.',
              },
              uri: `/branches/${branch}/apis/${slugifiedFilename}`,
            },
          });

        const result = await run(['--branch', branch, filename, '--key', key]);

        expect(result.error.message).toContain('The API definition has validation errors.');
        expect(result).toMatchSnapshot();

        mock.done();
      });
    });

    describe('and the command is being run in a CI environment', () => {
      beforeEach(githubActionsEnv.before);

      afterEach(githubActionsEnv.after);

      it('should overwrite an existing API definition without asking for confirmation', async () => {
        const mock = getAPIv2MockForGHA({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, { data: [{ filename: slugifiedFilename }] })
          .put(
            `/branches/1.0.0/apis/${slugifiedFilename}`,
            body =>
              body.match(
                `form-data; name="schema"; filename="${slugifiedFilename}"\r\nContent-Type: application/json`,
              ) &&
              // asserts that we're sending JSON
              body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
          )
          .reply(200, {
            data: {
              upload: { status: 'done' },
              uri: `/branches/${branch}/apis/${slugifiedFilename}`,
            },
          });

        const result = await run(['--branch', branch, filename, '--key', key]);

        expect(result).toMatchSnapshot();

        mock.done();
      });

      it('should create a new API definition from a nested path without prompting in CI', async () => {
        const mock = getAPIv2MockForGHA({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, { data: [] })
          .post(
            `/branches/${branch}/apis`,
            body =>
              body.match(
                `form-data; name="schema"; filename="${slugifiedFilename}"\r\nContent-Type: application/json`,
              ) && body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
          )
          .reply(200, {
            data: {
              upload: { status: 'done' },
              uri: `/branches/${branch}/apis/${slugifiedFilename}`,
            },
          });

        const result = await run(['--branch', branch, filename, '--key', key]);

        expect(result).toMatchSnapshot();

        mock.done();
      });

      it('should error out if an object ID is passed and there is a legacy match found', async () => {
        const customSlug = '687855c3600c6e14c79a94cb';
        const existingFilename = 'legacy-spec.json';
        const mock = getAPIv2MockForGHA({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, { data: [{ legacy_id: customSlug, filename: existingFilename }] });

        const result = await run(['--branch', branch, filename, '--key', key, '--slug', customSlug]);

        expect(result).toMatchSnapshot();

        mock.done();
      });
    });

    describe('given that the `--branch` flag is not set', () => {
      it('should default to the `stable` version', async () => {
        prompts.inject([true]);
        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get('/branches/stable/apis')
          .reply(200, { data: [] })
          .post(
            '/branches/stable/apis',
            body =>
              body.match(
                `form-data; name="schema"; filename="${slugifiedFilename}"\r\nContent-Type: application/json`,
              ) &&
              // asserts that we're sending JSON
              body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
          )
          .reply(200, {
            data: {
              upload: { status: 'done' },
              uri: `/branches/stable/apis/${slugifiedFilename}`,
            },
          });

        const result = await run([filename, '--key', key]);

        expect(result).toMatchSnapshot();

        mock.done();
      });

      it('should use the version from the spec file if --`useSpecVersion` is passed', async () => {
        prompts.inject([true]);
        const altVersion = '1.2.3';
        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${altVersion}/apis`)
          .reply(200, { data: [] })
          .post(
            `/branches/${altVersion}/apis`,
            body =>
              body.match(
                `form-data; name="schema"; filename="${slugifiedFilename}"\r\nContent-Type: application/json`,
              ) &&
              // asserts that we're sending JSON
              body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
          )
          .reply(200, {
            data: {
              upload: { status: 'done' },
              uri: `/branches/${altVersion}/apis/${slugifiedFilename}`,
            },
          });

        const result = await run(['--useSpecVersion', filename, '--key', key]);

        expect(result).toMatchSnapshot();

        mock.done();
      });

      it('accepts an info.version formatted like v1.0-alpha', async () => {
        const prerelease = 'v1.0-alpha';
        const specPath = path.join(os.tmpdir(), `rdme-spec-prerelease-${process.pid}.json`);
        const spec = structuredClone(petstore);
        spec.info.version = prerelease;
        await fs.writeFile(specPath, JSON.stringify(spec));

        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get('/projects/me')
          .reply(200, { data: { subdomain: 'owl' } })
          .get(`/branches/${prerelease}/apis`)
          .reply(200, { data: [] });

        try {
          const { error, stdout } = await run(['--useSpecVersion', specPath, '--key', key, '--dry-run']);

          expect(error).toBeUndefined();
          expect(stdout).toContain(`Branch: ${prerelease}`);

          mock.done();
        } finally {
          nock.cleanAll();
          await fs.rm(specPath, { force: true });
        }
      });

      it('rejects an info.version that is not one path segment before calling the API', async () => {
        const specPath = path.join(os.tmpdir(), `rdme-spec-version-${process.pid}.json`);
        const spec = structuredClone(petstore);
        spec.info.version = '../../projects/me';
        await fs.writeFile(specPath, JSON.stringify(spec));

        const victim = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get('/branches/projects/me/apis')
          .reply(200, { data: [] });

        try {
          const { error } = await run(['--useSpecVersion', specPath, '--key', key]);

          expect(error?.message).toBe(`Invalid slug in ${specPath}: slugs must be a single URL-safe path segment.`);
          expect(victim.pendingMocks()).toHaveLength(1);
        } finally {
          nock.cleanAll();
          await fs.rm(specPath, { force: true });
        }
      });

      it('rejects a --slug that is not one path segment before uploading', async () => {
        const list = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get('/branches/stable/apis')
          .reply(200, { data: [] });
        const upload = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .post('/branches/stable/apis')
          .reply(200, { data: { upload: { status: 'done' }, uri: '/branches/stable/apis/secret.json' } });

        try {
          const { error } = await run([filename, '--key', key, '--branch', 'stable', '--slug', '../secret.json']);

          expect(error?.message).toBe(`Invalid slug in ${filename}: slugs must be a single URL-safe path segment.`);

          list.done();

          expect(upload.pendingMocks()).toHaveLength(1);
        } finally {
          nock.cleanAll();
        }
      });
    });
  });

  describe('given that the API definition is a URL', () => {
    it('should create a new API definition in ReadMe', async () => {
      const urlFilename = 'openapi.json';
      const fileMock = nock('https://example.com').get(`/${urlFilename}`).reply(200, petstore);

      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, {})
        .post(
          `/branches/${branch}/apis`,
          body =>
            body.match(`form-data; name="schema"; filename="${urlFilename}"`) &&
            // asserts that we're sending JSON
            body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
        )
        .reply(200, {
          data: {
            upload: { status: 'done' },
            uri: `/branches/${branch}/apis/openapi.json`,
          },
        });

      const result = await run(['--branch', branch, fileUrl, '--key', key]);

      expect(result).toMatchSnapshot();

      fileMock.done();
      mock.done();
    });

    it('should create a new API definition in ReadMe if there is no file extension and the file is JSON', async () => {
      const fileMock = nock('https://example.com').get(`/no-extension`).reply(200, petstore);

      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, {})
        .post(
          `/branches/${branch}/apis`,
          body =>
            body.match(`form-data; name="schema"; filename="no-extension.json"`) &&
            // asserts that we're sending JSON
            body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
        )
        .reply(200, {
          data: {
            upload: { status: 'done' },
            uri: `/branches/${branch}/apis/no-extension.json`,
          },
        });

      const result = await run(['--branch', branch, 'https://example.com/no-extension', '--key', key]);

      expect(result).toMatchSnapshot();

      fileMock.done();
      mock.done();
    });

    it('should create a new API definition in ReadMe if there is no file extension and the file is YAML', async () => {
      const petstoreYAML = await fs.readFile(yamlFile, 'utf-8');
      const fileMock = nock('https://example.com').get(`/no-extension`).reply(200, petstoreYAML);

      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, {})
        .post(
          `/branches/${branch}/apis`,
          body =>
            body.match(`form-data; name="schema"; filename="no-extension.json"`) &&
            // asserts that we're sending JSON
            body.match(`{"title":"Swagger Petstore","description":"This is a sample server Petstore server.`),
        )
        .reply(200, {
          data: {
            upload: { status: 'done' },
            uri: `/branches/${branch}/apis/no-extension.json`,
          },
        });

      const result = await run(['--branch', branch, 'https://example.com/no-extension', '--key', key]);

      expect(result).toMatchSnapshot();

      fileMock.done();
      mock.done();
    });

    it('should create a new API definition in ReadMe if there is no path and the file is JSON', async () => {
      const fileMock = nock('https://example.com').get(`/`).reply(200, petstore);

      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, {})
        .post(
          `/branches/${branch}/apis`,
          body =>
            body.match(`form-data; name="schema"; filename="openapi.json"`) &&
            // asserts that we're sending JSON
            body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
        )
        .reply(200, {
          data: {
            upload: { status: 'done' },
            uri: `/branches/${branch}/apis/openapi.json`,
          },
        });

      const result = await run(['--branch', branch, 'https://example.com', '--key', key]);

      expect(result).toMatchSnapshot();

      fileMock.done();
      mock.done();
    });

    it('should create a new API definition in ReadMe if there is no path and the file is YAML', async () => {
      const petstoreYAML = await fs.readFile(yamlFile, 'utf-8');
      const fileMock = nock('https://example.com').get(`/`).reply(200, petstoreYAML);

      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, {})
        .post(
          `/branches/${branch}/apis`,
          body =>
            body.match(`form-data; name="schema"; filename="openapi.json"`) &&
            // asserts that we're sending JSON
            body.match(`{"title":"Swagger Petstore","description":"This is a sample server Petstore server.`),
        )
        .reply(200, {
          data: {
            upload: { status: 'done' },
            uri: `/branches/${branch}/apis/openapi.json`,
          },
        });

      const result = await run(['--branch', branch, 'https://example.com', '--key', key]);

      expect(result).toMatchSnapshot();

      fileMock.done();
      mock.done();
    });

    it('should update an existing API definition in ReadMe', async () => {
      prompts.inject([true]);

      const urlFilename = 'openapi.json';
      const fileMock = nock('https://example.com').get(`/${urlFilename}`).reply(200, petstore);

      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [{ filename: 'openapi.json' }] })
        .put(
          '/branches/1.0.0/apis/openapi.json',
          body =>
            body.match(`form-data; name="schema"; filename="${urlFilename}"\r\nContent-Type: application/json`) &&
            // asserts that we're sending JSON
            body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
        )
        .reply(200, {
          data: {
            upload: { status: 'done' },
            uri: `/branches/${branch}/apis/openapi.json`,
          },
        });

      const result = await run(['--branch', branch, fileUrl, '--key', key]);

      expect(result).toMatchSnapshot();

      fileMock.done();
      mock.done();
    });

    it('should update an existing API definition in ReadMe and the URL lacks an extension', async () => {
      prompts.inject([true]);

      const urlFilename = 'no-extension';
      const fileMock = nock('https://example.com').get(`/${urlFilename}`).reply(200, petstore);

      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [{ filename: 'no-extension.json' }] })
        .put(
          '/branches/1.0.0/apis/no-extension.json',
          body =>
            body.match(`form-data; name="schema"; filename="${urlFilename}.json"\r\nContent-Type: application/json`) &&
            // asserts that we're sending JSON
            body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
        )
        .reply(200, {
          data: {
            upload: { status: 'done' },
            uri: `/branches/${branch}/apis/openapi.json`,
          },
        });

      const result = await run(['--branch', branch, 'https://example.com/no-extension', '--key', key]);

      expect(result).toMatchSnapshot();

      fileMock.done();
      mock.done();
    });

    it('should handle issues fetching from the URL', async () => {
      const fileMock = nock('https://example.com').get('/openapi.json').reply(400, {});

      const result = await run(['--branch', branch, fileUrl, '--key', key]);

      expect(result).toMatchSnapshot();

      fileMock.done();
    });

    describe('and the `--slug` flag is passed', () => {
      it('should create a new API definition in ReadMe with the specified slug', async () => {
        const customSlug = 'custom-slug';
        const fileMock = nock('https://example.com').get('/openapi.json').reply(200, petstore);

        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, {})
          .post(
            `/branches/${branch}/apis`,
            body =>
              body.match(`form-data; name="schema"; filename="${customSlug}.json"\r\nContent-Type: application/json`) &&
              // asserts that we're sending JSON
              body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
          )
          .reply(200, {
            data: {
              upload: { status: 'done' },
              uri: `/branches/${branch}/apis/${customSlug}.json`,
            },
          });

        const result = await run(['--branch', branch, fileUrl, '--key', key, '--slug', 'custom-slug']);

        expect(result).toMatchSnapshot();

        fileMock.done();
        mock.done();
      });

      it('should create a new API definition in ReadMe with the specified slug where URL is a query param', async () => {
        const customFilename = 'custom-slug.json';
        const fileMock = nock('https://example.com').get('/openapi.json?somequery=true').reply(200, petstore);

        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, {})
          .post(
            `/branches/${branch}/apis`,
            body =>
              body.match(`form-data; name="schema"; filename="${customFilename}"\r\nContent-Type: application/json`) &&
              // asserts that we're sending JSON
              body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
          )
          .reply(200, {
            data: {
              upload: { status: 'done' },
              uri: `/branches/${branch}/apis/${customFilename}`,
            },
          });

        const result = await run([
          '--branch',
          branch,
          `${fileUrl}?somequery=true`,
          '--key',
          key,
          '--slug',
          'custom-slug',
        ]);

        expect(result).toMatchSnapshot();

        fileMock.done();
        mock.done();
      });

      it('should create a new API definition in ReadMe with the specified slug where URL has no path and the file is JSON', async () => {
        const customFilename = 'custom-slug.json';
        const fileMock = nock('https://example.com').get('/').reply(200, petstore);

        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, {})
          .post(
            `/branches/${branch}/apis`,
            body =>
              body.match(`form-data; name="schema"; filename="${customFilename}"\r\nContent-Type: application/json`) &&
              // asserts that we're sending JSON
              body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
          )
          .reply(200, {
            data: {
              upload: { status: 'done' },
              uri: `/branches/${branch}/apis/${customFilename}`,
            },
          });

        const result = await run(['--branch', branch, `https://example.com`, '--key', key, '--slug', 'custom-slug']);

        expect(result).toMatchSnapshot();

        fileMock.done();
        mock.done();
      });

      it('should create a new API definition in ReadMe with the specified slug where URL has no path and the file is YAML', async () => {
        const customSlug = 'custom-slug';
        const customFilename = `${customSlug}.json`;
        const petstoreYAML = await fs.readFile(yamlFile, 'utf-8');
        const fileMock = nock('https://example.com').get('/').reply(200, petstoreYAML);

        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, {})
          .post(
            `/branches/${branch}/apis`,
            body =>
              body.match(`form-data; name="schema"; filename="${customFilename}"\r\nContent-Type: application/json`) &&
              // asserts that we're sending JSON
              body.match(`{"title":"Swagger Petstore","description":"This is a sample server Petstore server.`),
          )
          .reply(200, {
            data: {
              upload: { status: 'done' },
              uri: `/branches/${branch}/apis/${customFilename}`,
            },
          });

        const result = await run(['--branch', branch, `https://example.com`, '--key', key, '--slug', customSlug]);

        expect(result).toMatchSnapshot();

        fileMock.done();
        mock.done();
      });

      it('should create a new API definition in ReadMe with a custom slug with YAML file extension where URL has no path and the file is YAML', async () => {
        const customSlug = 'custom-slug';
        const customFilename = `${customSlug}.yml`;
        const petstoreYAML = await fs.readFile(yamlFile, 'utf-8');
        const fileMock = nock('https://example.com').get('/').reply(200, petstoreYAML);

        const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
          .get(`/branches/${branch}/apis`)
          .reply(200, {})
          .post(
            `/branches/${branch}/apis`,
            body =>
              body.match(
                `form-data; name="schema"; filename="${customFilename}"\r\nContent-Type: application/x-yaml`,
              ) &&
              // asserts that we're sending YAML
              body.match(`openapi: 3.0.0\ninfo:\n  title: Swagger Petstore\n  description: >-\n`),
          )
          .reply(200, {
            data: {
              upload: { status: 'done' },
              uri: `/branches/${branch}/apis/${customFilename}`,
            },
          });

        const result = await run(['--branch', branch, `https://example.com`, '--key', key, '--slug', customFilename]);

        expect(result).toMatchSnapshot();

        fileMock.done();
        mock.done();
      });
    });
  });

  describe('given that the confirm overwrite flag is passed', () => {
    it('should overwrite an existing API definition without asking for confirmation', async () => {
      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [{ filename: slugifiedFilename }] })
        .put(
          `/branches/${branch}/apis/${slugifiedFilename}`,
          body =>
            body.match(`form-data; name="schema"; filename="${slugifiedFilename}"\r\nContent-Type: application/json`) &&
            // asserts that we're sending JSON
            body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
        )
        .reply(200, {
          data: {
            upload: { status: 'done' },
            uri: `/branches/${branch}/apis/${slugifiedFilename}`,
          },
        });

      const result = await run(['--branch', branch, filename, '--key', key, '--confirm-overwrite']);

      expect(result.stdout).toContain('was successfully updated in ReadMe!');

      mock.done();
    });
  });

  describe('given that the "--legacy-id" flag is passed', () => {
    it('should update an existing spec with matching legacy_id', async () => {
      const legacyId = '1234567890';
      const existingFilename = 'legacy-spec.json';
      prompts.inject([true]);
      const getMock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [{ legacy_id: legacyId, filename: existingFilename }] });

      const putMock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .put(
          `/branches/${branch}/apis/${existingFilename}`,
          body =>
            body.match(`form-data; name="schema"; filename="${existingFilename}"\r\nContent-Type: application/json`) &&
            // asserts that we're sending JSON
            body.match(`{"openapi":"3.0.0","info":{"version":"1.2.3","title":"Single Path",`),
        )
        .reply(200, {
          data: {
            upload: { status: 'done' },
            uri: `/branches/${branch}/apis/${existingFilename}`,
          },
        });

      const result = await run(['--branch', branch, filename, '--key', key, '--legacy-id', legacyId]);

      expect(result).toMatchSnapshot();

      getMock.done();
      putMock.done();
    });

    it('should error if no matching API definition found (and there are no existing definitions)', async () => {
      const legacyId = '1234567890';
      prompts.inject([true]);
      const getMock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [] });

      const result = await run(['--branch', branch, filename, '--key', key, '--legacy-id', legacyId]);

      expect(result).toMatchSnapshot();

      getMock.done();
    });

    it('should error if no matching API definition found (and there is a single existing definition)', async () => {
      const legacyId = '1234567890';
      prompts.inject([true]);
      const getMock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, {
          data: [{ legacy_id: 'some-mismatching-id1', filename: 'file1.json' }],
        });

      const result = await run(['--branch', branch, filename, '--key', key, '--legacy-id', legacyId]);

      expect(result).toMatchSnapshot();

      getMock.done();
    });

    it('should error if no matching API definition found (and there are several existing definitions)', async () => {
      const legacyId = '1234567890';
      prompts.inject([true]);
      const getMock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, {
          data: [
            { legacy_id: 'some-mismatching-id1', filename: 'file1.json' },
            { legacy_id: 'some-mismatching-id2', filename: 'file2.json' },
            { legacy_id: 'some-mismatching-id3', filename: 'file3.json' },
          ],
        });

      const result = await run(['--branch', branch, filename, '--key', key, '--legacy-id', legacyId]);

      expect(result).toMatchSnapshot();

      getMock.done();
    });
  });

  describe('given that the --dry-run flag is passed', () => {
    it('should output the expected dry run result but not make the actual API request', async () => {
      const getMock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [] });

      const result = await run(['--branch', branch, filename, '--key', key, '--dry-run']);

      expect(result).toMatchSnapshot();

      getMock.done();
    });

    it('should show Overwrite Existing: Yes when an existing API definition exists', async () => {
      const getMock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [{ filename: slugifiedFilename }] });

      const result = await run(['--branch', branch, filename, '--key', key, '--dry-run']);

      expect(result).toMatchSnapshot();

      getMock.done();
    });
  });

  describe('project context in output', () => {
    it('should include the project subdomain in the overwrite prompt and success message', async () => {
      prompts.inject([true]);
      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get('/projects/me')
        .reply(200, { data: { name: 'Owl Factory', subdomain: 'owl-factory' } })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [{ filename: slugifiedFilename }] })
        .put(`/branches/${branch}/apis/${slugifiedFilename}`)
        .reply(200, {
          data: {
            upload: { status: 'done' },
            uri: `/branches/${branch}/apis/${slugifiedFilename}`,
          },
        });

      const result = await run(['--branch', branch, filename, '--key', key]);

      expect(result.error).toBeUndefined();
      expect(result.stdout).toContain(
        `🚀 Your API definition (${slugifiedFilename}) was successfully updated in your owl-factory project in ReadMe!`,
      );
      expect(promptSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          message: `This will overwrite the existing API definition for ${slugifiedFilename} in the owl-factory project. Are you sure you want to continue?`,
        }),
      );

      mock.done();
    });

    it('should include the project subdomain in the still-processing message when polling ends', async () => {
      prompts.inject([true]);
      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get('/projects/me')
        .reply(200, { data: { name: 'Owl Factory', subdomain: 'owl-factory' } })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [] })
        .post(`/branches/${branch}/apis`)
        .reply(200, {
          data: {
            upload: { status: 'pending' },
            uri: `/branches/${branch}/apis/${slugifiedFilename}`,
          },
        })
        .get(`/branches/${branch}/apis/${slugifiedFilename}`)
        .times(28)
        .reply(200, {
          data: {
            upload: { status: 'pending' },
            uri: `/branches/${branch}/apis/${slugifiedFilename}`,
          },
        });

      const result = await run(['--branch', branch, filename, '--key', key]);

      expect(result.error).toBeUndefined();
      expect(result.stdout).toContain(
        `Your API definition (${slugifiedFilename}) was accepted into your owl-factory project and is still being processed by ReadMe.`,
      );

      mock.done();
    });

    it('should treat a project response without a subdomain as unknown', async () => {
      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get('/projects/me')
        .reply(200, { data: { name: 'Owl Factory' } })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [] });

      const result = await run(['--branch', branch, filename, '--key', key, '--dry-run']);

      expect(result.error).toBeUndefined();
      expect(result.stdout).toContain('Project: unknown');

      mock.done();
    });

    it('should include the project in dry-run output', async () => {
      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get('/projects/me')
        .reply(200, { data: { name: 'Owl Factory', subdomain: 'owl-factory' } })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [] });

      const result = await run(['--branch', branch, filename, '--key', key, '--dry-run']);

      expect(result.error).toBeUndefined();
      expect(result.stdout).toContain('Project: owl-factory');

      mock.done();
    });

    it('should show the project as unknown in dry-run output when the project lookup fails', async () => {
      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get('/projects/me')
        .reply(401, { title: 'Unauthorized', status: 401 })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [] });

      const result = await run(['--branch', branch, filename, '--key', key, '--dry-run']);

      expect(result.error).toBeUndefined();
      expect(result.stdout).toContain('Project: unknown');

      mock.done();
    });

    it('should not retry a failing project lookup', async () => {
      prompts.inject([true]);
      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get('/projects/me')
        .reply(502, 'Bad Gateway')
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [{ filename: slugifiedFilename }] })
        .put(`/branches/${branch}/apis/${slugifiedFilename}`)
        .reply(200, {
          data: {
            upload: { status: 'done' },
            uri: `/branches/${branch}/apis/${slugifiedFilename}`,
          },
        });

      const result = await run(['--branch', branch, filename, '--key', key]);

      expect(result.error).toBeUndefined();
      expect(result.stdout).toContain(
        `🚀 Your API definition (${slugifiedFilename}) was successfully updated in ReadMe!`,
      );

      mock.done();
    });

    it('should fall back to the standard messaging when the project lookup fails', async () => {
      prompts.inject([true]);
      const mock = getAPIv2Mock({ authorization: `Bearer ${key}` })
        .get('/projects/me')
        .reply(401, { title: 'Unauthorized', status: 401 })
        .get(`/branches/${branch}/apis`)
        .reply(200, { data: [{ filename: slugifiedFilename }] })
        .put(`/branches/${branch}/apis/${slugifiedFilename}`)
        .reply(200, {
          data: {
            upload: { status: 'done' },
            uri: `/branches/${branch}/apis/${slugifiedFilename}`,
          },
        });

      const result = await run(['--branch', branch, filename, '--key', key]);

      expect(result.error).toBeUndefined();
      expect(result.stdout).toContain(
        `🚀 Your API definition (${slugifiedFilename}) was successfully updated in ReadMe!`,
      );
      expect(promptSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          message: `This will overwrite the existing API definition for ${slugifiedFilename}. Are you sure you want to continue?`,
        }),
      );

      mock.done();
    });
  });
});
