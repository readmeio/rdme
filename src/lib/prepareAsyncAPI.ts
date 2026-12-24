import type OASNormalize from 'oas-normalize';

import { realpath } from 'node:fs/promises';

import { $RefParser } from '@apidevtools/json-schema-ref-parser';
import { readFileInsideRoot } from '@readme/openapi-parser/lib/files';
import { prepareURL } from 'oas-normalize/lib/utils';

export default async function prepareAsyncAPI(oas: OASNormalize, specPath: string, pathsRoot?: string, title?: string) {
  const root = oas.type === 'path' ? pathsRoot : undefined;
  const source = root ? await realpath(specPath) : oas.type === 'url' ? prepareURL(specPath).url : '';
  const rootRefs = new Map<{ $ref?: string }, string>();
  const parser = new $RefParser<Record<string, unknown>>();
  const schema = await oas.load();
  const bundled = await parser.bundle(source, schema, {
    bundle: {
      // Even with optimization disabled, a reference chain ending in another file can be shortened.
      optimizeInternalRefs: false,
      onBundle(ref, node, parent, key) {
        const isChannel = key === 'channel' && parent !== schema.channels;
        if (!isChannel && !Array.isArray(parent)) return;
        const fragment = isChannel
          ? ref.search(/#\/channels\/[^/]*$/)
          : ref.search(/#\/(?:channels\/[^/]*\/messages\/[^/]*|servers\/[^/]*)$/);
        if (fragment !== -1) rootRefs.set(node, ref.slice(fragment));
      },
    },
    resolve: {
      file: root ? { read: file => readFileInsideRoot(decodeURIComponent(file.url), root) } : false,
    },
  });
  // AsyncAPI requires operation and channel references to go through the root channels and servers.
  for (const [node, ref] of rootRefs) {
    if (
      node.$ref?.startsWith('#/') &&
      node.$ref !== ref &&
      parser.$refs.exists(ref) &&
      parser.$refs.get(ref) === parser.$refs.get(node.$ref)
    ) {
      node.$ref = ref;
    }
  }
  const { info } = bundled;
  if (!info || typeof info !== 'object' || !('version' in info) || typeof info.version !== 'string') {
    throw new TypeError('An AsyncAPI definition must have a string info.version.');
  }
  if (title) Object.assign(info, { title });

  return { preparedSpec: JSON.stringify(bundled), specVersion: info.version };
}
