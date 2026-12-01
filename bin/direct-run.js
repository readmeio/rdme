// @ts-check
import { realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/**
 * True when this module is the process entrypoint.
 * A symlinked checkout makes `process.argv[1]` and `import.meta.url` differ,
 * and a string compare then skips `main()` and exits 0.
 *
 * @param {string} metaUrl `import.meta.url` of the entry file
 * @param {string | undefined} [entry] Defaults to `process.argv[1]`
 */
export function isDirectRun(metaUrl, entry = process.argv[1]) {
  if (!entry) return false;

  try {
    return realpathSync(fileURLToPath(metaUrl)) === realpathSync(entry);
  } catch {
    return false;
  }
}
