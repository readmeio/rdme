import type { APIv2PageUploadCommands } from '../index.js';
import type { PageMetadata } from './readPage.js';
import type { PageRequestSchema, PageResponseSchema } from './types/index.js';

import path from 'node:path';

import chalk from 'chalk';
import ora from 'ora';

import { APIv2Error } from './apiError.js';
import { oraOptions } from './logger.js';
import { assertSectionExists, pageRoute, pageSection } from './pageSection.js';
import { allowedMarkdownExtensions, findPages } from './readPage.js';
import { decodeURILastSegment } from './safePath.js';
import { assertSlug } from './slug.js';
import { categoryUriRegexPattern, parentUriRegexPattern } from './types/index.js';
import { validateFrontmatter } from './validateFrontmatter.js';

type GuidesOrReferenceRequestSchema = PageRequestSchema<'guides' | 'pages' | 'reference'>;

type PageResponseRepresentation = PageResponseSchema<
  'changelogs' | 'custom_pages' | 'guides' | 'pages' | 'reference'
>['data'];

interface BasePushResult {
  filePath: string;

  /**
   * The result of the upload operation.
   * - `created`: The page was created in ReadMe.
   * - `failed`: There was a failure when attempting to create or update the page.
   * - `skipped`: The page was skipped due to no frontmatter data.
   * - `updated`: The page was updated in ReadMe.
   */
  result: 'created' | 'failed' | 'skipped' | 'updated';
  slug: string;
}
interface CreatePushResult extends BasePushResult {
  /**
   * The full response from the ReadMe API. If this is `null`,
   * the page was a dry run and no request was made.
   */
  response: PageResponseRepresentation | null;
  result: 'created';
}
interface FailedPushResult extends BasePushResult {
  error: APIv2Error | Error;
  result: 'failed';
}
interface SkippedPushResult extends BasePushResult {
  result: 'skipped';
}
interface UpdatePushResult extends BasePushResult {
  /**
   * The full response from the ReadMe API. If this is `null`,
   * the page was a dry run and no request was made.
   */
  response: PageResponseRepresentation | null;
  result: 'updated';
}

export type PushResult = CreatePushResult | FailedPushResult | SkippedPushResult | UpdatePushResult;

export interface FullUploadResults {
  created: CreatePushResult[];
  failed: FailedPushResult[];
  skipped: SkippedPushResult[];
  updated: UpdatePushResult[];
}

/**
 * Reads the contents of the specified Markdown or HTML file
 * and creates/updates the corresponding page in ReadMe
 */
async function pushPage(
  this: APIv2PageUploadCommands,
  /** the file data */
  fileData: PageMetadata,
): Promise<PushResult> {
  const { key, 'dry-run': dryRun } = this.flags;
  const { content, filePath, slug } = fileData;
  const data = fileData.data;
  let route = `/${pageRoute.call(this)}`;
  const section = pageSection.call(this);
  // the changelog route is not versioned
  const branch = this.route === 'changelogs' ? null : this.flags.branch;
  const branchPath = branch ? encodeURIComponent(branch) : null;
  if (branchPath) {
    route = `/branches/${branchPath}${route}`;
  }
  const slugPath = encodeURIComponent(slug);

  const headers = new Headers({ authorization: `Bearer ${key}`, 'Content-Type': 'application/json' });

  if (!Object.keys(data).length) {
    this.debug(`No frontmatter attributes found for ${filePath}, not syncing`);
    return { filePath, result: 'skipped', slug };
  }

  let payload: PageRequestSchema<typeof this.route> = {
    ...data,
    content: {
      body: content,
      ...(typeof data.content === 'object' ? data.content : {}),
    },
    slug,
  };

  try {
    // normalize the category uri
    if ('category' in payload && payload.category?.uri) {
      const regex = new RegExp(categoryUriRegexPattern);
      if (!regex.test(payload.category.uri)) {
        let uri = payload.category.uri;
        this.debug(`normalizing category uri ${uri} for ${filePath}`);
        // remove leading and trailing slashes
        uri = uri.replace(/^\/|\/$/g, '');
        payload.category.uri = `/branches/${branch}/categories/${section}/${uri}`;
      }
    }

    // normalize the parent uri
    if ('parent' in payload && payload.parent?.uri) {
      const regex = new RegExp(parentUriRegexPattern);
      if (!regex.test(payload.parent.uri)) {
        let uri = payload.parent.uri;
        this.debug(`normalizing parent uri ${uri} for ${filePath}`);
        // remove leading and trailing slashes
        uri = uri.replace(/^\/|\/$/g, '');
        payload.parent.uri = `/branches/${branch}/${section}/${uri}`;
      }
    }

    if (this.route === 'custom_pages') {
      const customPagePayload = structuredClone(payload) as PageRequestSchema<typeof this.route>;
      const type = path.extname(filePath).toLowerCase() === '.html' ? 'html' : 'markdown';
      if (typeof customPagePayload.content === 'object' && customPagePayload.content) {
        customPagePayload.content.type = type;
      } else {
        customPagePayload.content = { type };
      }
      payload = customPagePayload;
    }

    const createPage = (): CreatePushResult | Promise<CreatePushResult> => {
      if (dryRun) {
        return { filePath, response: null, result: 'created', slug };
      }

      return this.readmeAPIFetch(
        route,
        { method: 'POST', headers, body: JSON.stringify(payload) },
        {
          file: {
            path: filePath,
            type: 'path',
          },
        },
      )
        .then(res => this.handleAPIRes(res))
        .then(res => {
          return { filePath, response: res?.data || {}, result: 'created', slug };
        });
    };

    const updatePage = (): Promise<UpdatePushResult> | UpdatePushResult => {
      if (dryRun) {
        return { filePath, response: null, result: 'updated', slug };
      }

      // omits the slug from the PATCH payload since this would lead to unexpected behavior
      delete payload.slug;

      return this.readmeAPIFetch(
        `${route}/${slugPath}`,
        {
          method: 'PATCH',
          headers,
          body: JSON.stringify(payload),
        },
        {
          file: {
            path: filePath,
            type: 'path',
          },
        },
      )
        .then(res => this.handleAPIRes(res))
        .then(res => {
          return { filePath, response: res?.data || {}, result: 'updated', slug };
        });
    };

    return this.readmeAPIFetch(`${route}/${slugPath}`, {
      method: 'GET',
      headers,
    }).then(async res => {
      if (!res.ok) {
        if (res.status !== 404) {
          return this.handleAPIRes(res);
        }
        this.debug(`error retrieving data for ${slug}, creating page`);
        return createPage();
      }
      this.debug(`data received for ${slug}, updating page`);
      return updatePage();
    });
  } catch (e) {
    return { error: e, filePath, result: 'failed', slug };
  }
}

function numericPosition(data: GuidesOrReferenceRequestSchema): number {
  const p = data.position;
  if (typeof p === 'number' && Number.isFinite(p)) return p;
  if (typeof p === 'string') {
    const n = Number(p);
    if (Number.isFinite(n)) return n;
  }

  return Number.POSITIVE_INFINITY;
}

function compareUploadPriority(
  left: PageMetadata<GuidesOrReferenceRequestSchema>,
  right: PageMetadata<GuidesOrReferenceRequestSchema>,
): number {
  const leftPos = numericPosition(left.data);
  const rightPos = numericPosition(right.data);
  if (leftPos !== rightPos) {
    // Avoid `Infinity - Infinity` -> `NaN` which would poison sort when both sides do not have a
    // `position`.
    return leftPos < rightPos ? -1 : 1;
  }

  return left.slug.localeCompare(right.slug, undefined, {
    numeric: true,
    sensitivity: 'base',
  });
}

/**
 * Resolve `parent.uri` to a slug in this upload batch.
 *
 * The value may be a bare slug (`zz-group`) or the full page address
 * (`/branches/1.0/reference/zz-group`). The batch is keyed by slug, so a full address matches
 * only once its last path segment is taken. A trailing slash is ignored so it does not hide
 * that segment.
 */
function parentSlugInBatch(
  parentUri: unknown,
  filesBySlug: Map<string, PageMetadata<GuidesOrReferenceRequestSchema>>,
): string | undefined {
  if (typeof parentUri !== 'string' || !parentUri) return undefined;
  if (filesBySlug.has(parentUri)) return parentUri;

  const slug = decodeURILastSegment(parentUri.replace(/\/+$/, ''));
  if (slug && filesBySlug.has(slug)) return slug;

  return undefined;
}

/**
 * Sort files for uploading.
 *
 * Every page is uploaded after its parent as defined by `parent.uri` when present and when the
 * parent is in the same upload batch. `parent.uri` may be a bare slug or a full page address.
 * Pages within these batches are then sorted by ascending `position` when present; ties are
 * broken by natural order of the page `slug` (numeric substrings compare as numbers, e.g.
 * `page-4` before `page-10`).
 *
 * @see {@link https://github.com/readmeio/rdme/pull/973}
 * @see {@link https://github.com/readmeio/rdme/issues/1552}
 * @returns An array of sorted PageMetadata objects
 */
function sortFiles(
  files: PageMetadata<GuidesOrReferenceRequestSchema>[],
): PageMetadata<GuidesOrReferenceRequestSchema>[] {
  // A plain object keyed by slug treats `__proto__` and `constructor` as special.
  const filesBySlug = new Map(files.map(file => [file.slug, file]));
  const pageBySlug = (slug: string): PageMetadata<GuidesOrReferenceRequestSchema> => {
    const page = filesBySlug.get(slug);
    if (!page) throw new Error(`Missing page for slug ${slug}`);
    return page;
  };
  const byPriority = (left: string, right: string) => compareUploadPriority(pageBySlug(left), pageBySlug(right));

  const slugs = [...filesBySlug.keys()];
  const inDegree = new Map<string, number>();
  const childrenByParent = new Map<string, string[]>();

  for (const obj of filesBySlug.values()) {
    const parentKey = parentSlugInBatch(obj.data.parent?.uri, filesBySlug);
    if (parentKey && filesBySlug.has(parentKey)) {
      const children = childrenByParent.get(parentKey) ?? [];
      children.push(obj.slug);
      childrenByParent.set(parentKey, children);
      inDegree.set(obj.slug, (inDegree.get(obj.slug) ?? 0) + 1);
    } else {
      inDegree.set(obj.slug, 0);
    }
  }

  const sorted: PageMetadata<GuidesOrReferenceRequestSchema>[] = [];
  const ready = slugs.filter(slug => (inDegree.get(slug) ?? 0) === 0);
  ready.sort(byPriority);

  while (ready.length > 0) {
    const nextSlug = ready.shift();
    if (!nextSlug) break;
    sorted.push(pageBySlug(nextSlug));

    for (const childSlug of childrenByParent.get(nextSlug) ?? []) {
      const newDeg = (inDegree.get(childSlug) ?? 0) - 1;
      inDegree.set(childSlug, newDeg);
      if (newDeg === 0) {
        ready.push(childSlug);
        ready.sort(byPriority);
      }
    }
  }

  if (sorted.length !== files.length) {
    throw new Error('Cyclic dependency');
  }

  return sorted;
}

/**
 * Takes a path (either to a directory of files or to a single file)
 * and syncs those (either via POST or PATCH) to ReadMe.
 * @returns An array of objects with the results
 */
export default async function syncPagePath(this: APIv2PageUploadCommands): Promise<FullUploadResults> {
  const { path: pathInput } = this.args;
  const { 'dry-run': dryRun, 'max-errors': maxErrors, 'skip-validation': skipValidation } = this.flags;

  const validFileExtensions = [...allowedMarkdownExtensions];
  if (this.route === 'custom_pages') {
    validFileExtensions.push('.html');
  }

  let unsortedFiles = await findPages.call(this, pathInput, validFileExtensions);

  // Refuse a branch that is not one URL segment before any request goes out.
  if (this.route !== 'changelogs') {
    assertSlug(this.flags.branch, pathInput);
  }

  if (this.route === 'pages') {
    await assertSectionExists.call(this);
  }

  if (skipValidation) {
    this.warn('Skipping pre-upload validation of the Markdown file(s). This is not recommended.');
  } else {
    const validationResults = await validateFrontmatter.call(this, unsortedFiles);

    // if autofixes were applied, we return the results immediately
    if (validationResults.status.includes('autofixed')) {
      return {
        created: [],
        updated: [],
        skipped: validationResults.pages.map(page => ({
          filePath: page.filePath,
          result: 'skipped',
          slug: page.slug,
        })),
        failed: [],
      };
    }

    unsortedFiles = validationResults.pages;
  }

  // topological sort the files
  const sortedFiles =
    this.route === 'changelogs' || this.route === 'custom_pages'
      ? (unsortedFiles as PageMetadata<PageRequestSchema<typeof this.route>>[])
      : sortFiles(unsortedFiles as PageMetadata<GuidesOrReferenceRequestSchema>[]);

  // Refuse a slug that is not one URL segment before any page request, including a sibling that
  // would otherwise upload first.
  for (const fileData of sortedFiles) {
    if (Object.keys(fileData.data).length) {
      assertSlug(fileData.slug, fileData.filePath);
    }
  }

  const uploadSpinner = ora({ ...oraOptions() }).start(
    dryRun
      ? "🎭 Uploading files to ReadMe (but not really because it's a dry run)..."
      : '🚀 Uploading files to ReadMe...',
  );

  const count = { succeeded: 0, failed: 0 };

  // push the files to ReadMe
  const rawResults: PromiseSettledResult<PushResult>[] = [];
  for await (const fileData of sortedFiles) {
    try {
      const res = await pushPage.call(this, fileData);
      rawResults.push({
        status: 'fulfilled',
        value: res,
      });
      count.succeeded += 1;
    } catch (err) {
      rawResults.push({
        status: 'rejected',
        reason: err,
      });
      count.failed += 1;
    } finally {
      uploadSpinner.suffixText = `(${count.succeeded} succeeded, ${count.failed} failed)`;
    }
  }

  const results = rawResults.reduce<FullUploadResults>(
    (acc, result, index) => {
      if (result.status === 'fulfilled') {
        const pushResult = result.value;
        if (pushResult.result === 'created') {
          acc.created.push(pushResult);
        } else if (pushResult.result === 'updated') {
          acc.updated.push(pushResult);
        } else if (pushResult.result === 'failed') {
          acc.failed.push(pushResult);
        } else {
          acc.skipped.push(pushResult);
        }
      } else {
        // we're ignoring these ones for now since errors are handled in the catch block
        acc.failed.push({
          error: result.reason,
          filePath: sortedFiles[index].filePath,
          result: 'failed',
          slug: sortedFiles[index].slug,
        });
      }

      return acc;
    },
    { created: [], updated: [], skipped: [], failed: [] },
  );

  uploadSpinner.suffixText = '';

  if (results.failed.length) {
    uploadSpinner.fail(`${uploadSpinner.text} ${results.failed.length} file(s) failed.`);
  } else {
    uploadSpinner.succeed(`${uploadSpinner.text} done!`);
  }

  if (results.created.length) {
    this.log(
      dryRun
        ? `🌱 The following ${results.created.length} page(s) do not currently exist in ReadMe and will be created:`
        : `🌱 Successfully created ${results.created.length} page(s) in ReadMe:`,
    );
    results.created.forEach(({ filePath, slug }) => {
      this.log(`   - ${slug} (${chalk.underline(filePath)})`);
    });
  }

  if (results.updated.length) {
    this.log(
      dryRun
        ? `🔄 The following ${results.updated.length} page(s) already exist in ReadMe and will be updated:`
        : `🔄 Successfully updated ${results.updated.length} page(s) in ReadMe:`,
    );
    results.updated.forEach(({ filePath, slug }) => {
      this.log(`   - ${slug} (${chalk.underline(filePath)})`);
    });
  }

  if (results.skipped.length) {
    this.log(
      dryRun
        ? `⏭️ The following ${results.skipped.length} page(s) will be skipped due to no frontmatter data:`
        : `⏭️ Skipped ${results.skipped.length} page(s) in ReadMe due to no frontmatter data:`,
    );
    results.skipped.forEach(({ filePath, slug }) => {
      this.log(`   - ${slug} (${chalk.underline(filePath)})`);
    });
  }

  if (results.failed.length) {
    this.log(
      dryRun
        ? `🚨 Unable to fetch data about the following ${results.failed.length} page(s):`
        : `🚨 Received errors when attempting to upload ${results.failed.length} page(s):`,
    );
    results.failed.forEach(({ error, filePath }) => {
      let errorMessage = error.message || 'unknown error';
      if (error instanceof APIv2Error && error.response.title) {
        errorMessage = error.response.title;
      }

      this.log(`   - ${chalk.underline(filePath)}: ${errorMessage}`);
    });

    if (results.failed.length >= maxErrors && maxErrors !== -1) {
      if (results.failed.length === 1) {
        throw results.failed[0].error;
      } else {
        const errors = results.failed.map(({ error }) => error);
        throw new AggregateError(
          errors,
          dryRun
            ? `Multiple dry runs failed. To see more detailed errors for a page, run \`${this.config.bin} ${this.id} <path-to-page.md>\` --dry-run.`
            : `Multiple page uploads failed. To see more detailed errors for a page, run \`${this.config.bin} ${this.id} <path-to-page.md>\`.`,
        );
      }
    }
  }

  return results;
}
