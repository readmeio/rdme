import type { APIv2PageExportCommands, APIv2PageUploadCommands } from '../index.js';

type PageCommand = APIv2PageExportCommands | APIv2PageUploadCommands;

/**
 * The section of the project that a page command works with. This is the value that category
 * and parent page URIs are built with (e.g., `/branches/stable/categories/{section}/{title}`).
 *
 * The `docs` and `reference` commands are pinned to their own sections, while `pages` commands
 * work with whichever section is supplied through `--section`.
 */
export function pageSection(this: PageCommand): string {
  if ('section' in this.flags) {
    return this.flags.section;
  }

  return this.route;
}

/**
 * The API path, relative to a branch, of the pages that a command works with (e.g., `guides` or
 * `pages/tutorials`).
 */
export function pageRoute(this: PageCommand): string {
  if ('section' in this.flags) {
    return `pages/${encodeURIComponent(this.flags.section)}`;
  }

  return this.route;
}
