import type PagesUploadCommand from '../commands/pages/upload.js';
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

/**
 * Rewrites the section of a category or parent page URI (e.g.,
 * `/branches/stable/categories/guides/Title` or `/branches/stable/guides/slug`). URIs that aren't
 * fully qualified are returned as-is, since `syncPagePath` builds those with the right section.
 */
export function withSection(uri: string, section: string, type: 'category' | 'parent'): string {
  const pattern =
    type === 'category'
      ? /^(\/(?:branches|versions)\/[^/]+\/categories\/)[^/]+\//
      : /^(\/(?:branches|versions)\/[^/]+\/)[^/]+\//;

  return uri.replace(pattern, (_match, prefix: string) => `${prefix}${section}/`);
}

export type SectionKind = 'guide' | 'reference';

interface SearchSectionsResponse {
  data: { directory: string; kind: SectionKind }[];
}

/**
 * Confirms that the section a `pages` command was pointed at exists, so a typo in `--section`
 * fails once instead of once for every file.
 */
export async function assertSectionExists(this: PagesUploadCommand): Promise<void> {
  const { branch, key, section } = this.flags;

  const res = await this.readmeAPIFetch(
    `/branches/${encodeURIComponent(branch)}/categories/${encodeURIComponent(section)}`,
    { method: 'GET', headers: new Headers({ authorization: `Bearer ${key}` }) },
  );

  if (res.status === 404) {
    await res.body?.cancel();
    throw new Error(
      `The "${section}" section doesn't exist on the "${branch}" branch of your ReadMe project. Check that \`--section\` matches the directory name of one of your project's sections.`,
    );
  }

  await this.handleAPIRes(res);
}

/**
 * Works out whether a section holds guide or reference pages. `guides` and `reference` are fixed;
 * for a section that a project has added we look it up, and return `undefined` if we can't tell.
 */
export async function fetchSectionKind(this: PagesUploadCommand): Promise<SectionKind | undefined> {
  const { key, section } = this.flags;

  if (section === 'guides') return 'guide';
  if (section === 'reference') return 'reference';

  try {
    const res = await this.readmeAPIFetch('/search/sections', {
      method: 'GET',
      headers: new Headers({ authorization: `Bearer ${key}` }),
    });

    const { data } = await this.handleAPIRes<SearchSectionsResponse>(res);

    // For Enterprise projects this lists the sections of every child project too, and doesn't say
    // which project each one belongs to. If more than one kind of section shares this directory
    // name we can't tell which is ours, so we leave the kind unknown.
    const kinds = new Set(data.filter(s => s.directory === section).map(s => s.kind));
    const kind = kinds.size === 1 ? [...kinds][0] : undefined;
    this.debug(`section "${section}" is a ${kind ?? 'section of unknown kind'}`);
    return kind;
  } catch (err) {
    this.debug(`unable to look up the kind of section "${section}": ${err}`);
    return undefined;
  }
}
