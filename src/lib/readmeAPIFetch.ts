import type { APIv2PageCommands, CommandClass } from '../index.js';
import type { APIv2ErrorResponse } from './apiError.js';
import type { SectionKind } from './pageSection.js';
import type { SpecFileType } from './prepareOas.js';
import type { Hook } from '@oclif/core';
import type { SchemaObject } from 'oas/types';

import path from 'node:path';

import mime from 'mime-types';
import { ProxyAgent } from 'undici';

import { APIv1Error, APIv2Error } from './apiError.js';
import config from './config.js';
import { getPkgVersion } from './getPkg.js';
import { git } from './git.js';
import isCI, { ciName, isGHA, isTest } from './isCI.js';
import { debug, warn } from './logger.js';
import { redactProxyFromText, redactProxyUrl, redactResponseBody } from './secrets.js';
import readmeAPIv2Oas from './types/openapiDoc.js';

const SUCCESS_NO_CONTENT = 204;

/**
 * Configuration for retry logic with exponential backoff.
 * Used when the API returns 5xx server errors.
 */
export const MAX_RETRIES = 3;
const INITIAL_DELAY_MS = 1000;

/**
 * Determines if a response status code is retryable.
 * Only retry on 5xx server errors, not on 4xx client errors.
 */
function isRetryableStatus(status: number): boolean {
  return status >= 500 && status < 600;
}

/**
 * This contains a few pieces of information about a file so
 * we can properly construct a source URL for it.
 */
interface FilePathDetails {
  /** The URL or local file path */
  path: string;
  /** This is derived from the `oas-normalize` `type` property. */
  type: SpecFileType;
}

function getProxy() {
  // this is something of an industry standard env var, hence the checks for different casings
  return process.env.HTTPS_PROXY || process.env.https_proxy;
}

/**
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Warning}
 * @see {@link https://www.rfc-editor.org/rfc/rfc7234#section-5.5}
 * @see {@link https://github.com/marcbachmann/warning-header-parser}
 */
interface WarningHeader {
  agent: string;
  code: string;
  date?: string;
  message: string;
}

function stripQuotes(s: string) {
  if (!s) return '';
  return s.replace(/(^"|[",]*$)/g, '');
}

export interface Mappings {
  categories: Record<string, string>;
  parentPages: Record<string, string>;
}

/**
 * A generic response body type for responses from the ReadMe API.
 */
// oxlint-disable-next-line typescript/no-empty-object-type -- Generic typing for responses.
export interface ResponseBody extends Record<string, any> {}

export const emptyMappings: Mappings = { categories: {}, parentPages: {} };

/**
 * Parses Warning header into an array of warning header objects
 *
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Warning}
 * @see {@link https://www.rfc-editor.org/rfc/rfc7234#section-5.5}
 * @see {@link https://github.com/marcbachmann/warning-header-parser}
 */
function parseWarningHeader(
  /** The raw `Warning` header string */
  header: string,
): WarningHeader[] {
  try {
    const warnings = header.split(/([0-9]{3} [a-z0-9.@\-/]*) /g);

    let previous: WarningHeader;

    return warnings.reduce<WarningHeader[]>((all, w) => {
      // oxlint-disable-next-line no-param-reassign -- We need to mutate this variable for reducing.
      w = w.trim();
      const newError = w.match(/^([0-9]{3}) (.*)/);
      if (newError) {
        previous = { code: newError[1], agent: newError[2], message: '' };
      } else if (w) {
        const errorContent = w.split(/" "/);
        if (errorContent) {
          previous.message = stripQuotes(errorContent[0]);
          previous.date = stripQuotes(errorContent[1]);
          all.push(previous);
        }
      }
      return all;
    }, []);
  } catch (e) {
    debug(`error parsing warning header: ${e.message}`);
    return [{ code: '199', agent: '-', message: header }];
  }
}

/**
 * Getter function for a string to be used in the user-agent header based on the current
 * environment. Used for API v1 requests.
 *
 */
export function getUserAgent() {
  const gh = isGHA() ? '-github' : '';
  return `rdme${gh}/${getPkgVersion()}`;
}

/**
 * Creates a relative path for the file from the root of the repo,
 * otherwise returns the path
 */
async function normalizeFilePath(file: FilePathDetails) {
  if (file.type === 'path') {
    const repoRoot = await git.revparse(['--show-toplevel']).catch(e => {
      debug(`[fetch] error grabbing git root: ${e.message}`);
      return '';
    });

    return path.relative(repoRoot, file.path);
  }
  return file.path;
}

/**
 * Sanitizes and stringifies the `Headers` object for logging purposes
 */
function sanitizeHeaders(headers: Headers) {
  const raw = Array.from(headers.entries()).reduce<Record<string, string>>((prev, current) => {
    // oxlint-disable-next-line no-param-reassign -- We need to mutate this variable for reducing.
    prev[current[0]] = current[0].toLowerCase() === 'authorization' ? 'redacted' : current[1];
    return prev;
  }, {});
  return JSON.stringify(raw);
}

/**
 * Wrapper for the `fetch` API so we can add rdme-specific headers to all ReadMe API v1 requests.
 *
 * @deprecated This is for APIv1 only. Use {@link readmeAPIv2Fetch} instead, if possible.
 */
export async function readmeAPIv1Fetch(
  /** The pathname to make the request to. Must have a leading slash. */
  pathname: string,
  request: RequestInit = { headers: new Headers() },
  opts?: {
    /**
     * Optional object containing information about the file being sent. We use this to construct a
     * full source URL for the file.
     */
    file?: FilePathDetails;
  },
) {
  let source = 'cli';
  let headers = request.headers as Headers;

  if (!(request.headers instanceof Headers)) {
    headers = new Headers(request.headers);
  }

  headers.set('User-Agent', getUserAgent());

  if (isGHA()) {
    source = 'cli-gh';
    if (process.env.GITHUB_REPOSITORY) headers.set('x-github-repository', process.env.GITHUB_REPOSITORY);
    if (process.env.GITHUB_RUN_ATTEMPT) headers.set('x-github-run-attempt', process.env.GITHUB_RUN_ATTEMPT);
    if (process.env.GITHUB_RUN_ID) headers.set('x-github-run-id', process.env.GITHUB_RUN_ID);
    if (process.env.GITHUB_RUN_NUMBER) headers.set('x-github-run-number', process.env.GITHUB_RUN_NUMBER);
    if (process.env.GITHUB_SHA) headers.set('x-github-sha', process.env.GITHUB_SHA);

    if (opts?.file) {
      const filePath = await normalizeFilePath(opts?.file);
      if (filePath) {
        /**
         * Constructs a full URL to the file using GitHub Actions runner variables
         * @see {@link https://docs.github.com/en/actions/learn-github-actions/environment-variables#default-environment-variables}
         * @example https://github.com/readmeio/rdme/blob/cb4129d5c7b51ff3b50f933a9c7d0c3d0d33d62c/documentation/rdme.md
         */
        try {
          const sourceUrl = new URL(
            `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/blob/${process.env.GITHUB_SHA}/${filePath}`,
          ).href;
          headers.set('x-readme-source-url', sourceUrl);
        } catch (e) {
          debug(`error constructing github source url: ${e.message}`);
        }
      }
    }
  }

  if (isCI()) {
    headers.set('x-rdme-ci', ciName());
  }

  headers.set('x-readme-source', source);

  if (opts?.file && opts?.file.path && opts.file.type === 'url') {
    headers.set('x-readme-source-url', opts.file.path);
  }

  const fullUrl = `${config.host.v1}${pathname}`;
  const proxy = getProxy();
  const proxyForLog = proxy ? redactProxyUrl(proxy) : undefined;

  debug(
    `making ${(request.method || 'get').toUpperCase()} request to ${fullUrl} ${proxyForLog ? `with proxy ${proxyForLog} and ` : ''}with headers: ${sanitizeHeaders(headers)}`,
  );

  return fetch(fullUrl, {
    ...request,
    headers,
    // @ts-expect-error we need to clean up our undici usage here ASAP
    dispatcher: proxy ? new ProxyAgent(proxy) : undefined,
  })
    .then(res => {
      const warningHeader = res.headers.get('Warning');
      if (warningHeader) {
        debug(`received warning header: ${warningHeader}`);
        const warnings = parseWarningHeader(warningHeader);
        warnings.forEach(warning => {
          warn(warning.message, 'ReadMe API Warning:');
        });
      }
      return res;
    })
    .catch(e => {
      debug(redactProxyFromText(`error making fetch request: ${e}`, proxy));
      throw e;
    });
}

/**
 * Wrapper for the `fetch` API so we can add rdme-specific headers to all ReadMe API v2 requests.
 */
export async function readmeAPIv2Fetch<T extends Hook.Context = Hook.Context>(
  /**
   * `this` does not have to be a hook, it can also be a Command class. This type ensures that
   * `this` has the `config` and `debug` properties.
   */
  this: T,
  /** The pathname to make the request to. Must have a leading slash. */
  pathname: string,
  request: RequestInit = { headers: new Headers() },
  opts?: {
    /**
     * Optional object containing information about the file being sent. We use this to construct a
     * full source URL for the file.
     */
    file?: FilePathDetails;

    /**
     * Number of retries for 5xx server errors and network failures. Defaults to
     * {@link MAX_RETRIES}. Set to `0` to disable retries.
     */
    retries?: number;
  },
) {
  let source = 'cli';
  let headers = request.headers as Headers;

  if (!(request.headers instanceof Headers)) {
    headers = new Headers(request.headers);
  }

  headers.set(
    'User-Agent',
    this.config.userAgent.replace(this.config.name, `${this.config.name}${isGHA() ? '-github' : ''}`),
  );

  if (!headers.get('accept')) {
    headers.set('accept', 'application/json');
  }

  if (isGHA()) {
    source = 'cli-gh';
    if (process.env.GITHUB_REPOSITORY) headers.set('x-github-repository', process.env.GITHUB_REPOSITORY);
    if (process.env.GITHUB_RUN_ATTEMPT) headers.set('x-github-run-attempt', process.env.GITHUB_RUN_ATTEMPT);
    if (process.env.GITHUB_RUN_ID) headers.set('x-github-run-id', process.env.GITHUB_RUN_ID);
    if (process.env.GITHUB_RUN_NUMBER) headers.set('x-github-run-number', process.env.GITHUB_RUN_NUMBER);
    if (process.env.GITHUB_SHA) headers.set('x-github-sha', process.env.GITHUB_SHA);

    if (opts?.file) {
      const filePath = await normalizeFilePath(opts.file);
      if (filePath) {
        /**
         * Constructs a full URL to the file using GitHub Actions runner variables
         * @see {@link https://docs.github.com/en/actions/learn-github-actions/environment-variables#default-environment-variables}
         * @example https://github.com/readmeio/rdme/blob/cb4129d5c7b51ff3b50f933a9c7d0c3d0d33d62c/documentation/rdme.md
         */
        try {
          const sourceUrl = new URL(
            `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/blob/${process.env.GITHUB_SHA}/${filePath}`,
          ).href;
          headers.set('x-readme-source-url', sourceUrl);
        } catch (e) {
          this.debug(`error constructing github source url: ${e.message}`);
        }
      }
    }
  }

  if (isCI()) {
    headers.set('x-rdme-ci', ciName());
  }

  headers.set('x-readme-source', source);

  if (opts?.file && opts.file.path && opts.file.type === 'url') {
    headers.set('x-readme-source-url', opts.file.path);
  }

  const fullUrl = `${config.host.v2}${pathname}`;
  const proxy = getProxy();
  const proxyForLog = proxy ? redactProxyUrl(proxy) : undefined;

  this.debug(
    `making ${(request.method || 'get').toUpperCase()} request to ${fullUrl} ${proxyForLog ? `with proxy ${proxyForLog} and ` : ''}with headers: ${sanitizeHeaders(headers)}`,
  );

  const fetchOptions: RequestInit & { dispatcher?: ProxyAgent } = {
    ...request,
    headers,
    dispatcher: proxy ? new ProxyAgent(proxy) : undefined,
  };

  // Retry logic with exponential backoff for 5xx server errors
  let lastError: Error | undefined;
  const maxRetries = opts?.retries ?? MAX_RETRIES;

  // oxlint-disable no-await-in-loop -- Sequential delays required for retry logic with exponential backoff
  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    if (attempt > 0) {
      const delay = (isTest() ? 10 : INITIAL_DELAY_MS) * 2 ** (attempt - 1);
      this.debug(`retrying request (attempt ${attempt}/${maxRetries}) after ${delay}ms delay`);
      await new Promise(resolve => {
        setTimeout(resolve, delay);
      });
    }

    try {
      const res = await fetch(fullUrl, fetchOptions);

      // If we get a 5xx error and have retries left, log and continue to next attempt
      if (isRetryableStatus(res.status) && attempt < maxRetries) {
        const body = await res.text();
        this.debug(
          `received retryable status ${res.status} (attempt ${attempt + 1}/${maxRetries + 1}), will retry. Response preview: ${redactResponseBody(body).slice(0, 200)}`,
        );

        lastError = new Error(`Server returned ${res.status}`);
        // oxlint-disable-next-line no-continue
        continue;
      }

      // Handle warning headers on successful responses
      const warningHeader = res.headers.get('Warning');
      if (warningHeader) {
        this.debug(`received warning header: ${warningHeader}`);
        const warnings = parseWarningHeader(warningHeader);
        warnings.forEach(warning => {
          this.warn(`⚠️ ReadMe API Warning: ${warning.message}`);
        });
      }

      return res;
    } catch (e) {
      this.debug(
        redactProxyFromText(`error making fetch request (attempt ${attempt + 1}/${maxRetries + 1}): ${e}`, proxy),
      );
      const detail = e instanceof Error ? (e.stack ?? e.message) : String(e);
      this.debug(redactProxyFromText(detail, proxy));
      lastError = e;

      // If we've exhausted all retries then throw the error, otherwise continue to next retry
      // attempt.
      if (attempt >= maxRetries) {
        throw e;
      }
    }
  }
  // oxlint-enable no-await-in-loop

  // This should only be reached if all retries failed
  throw lastError || new Error('Request failed after maximum retries');
}

/**
 * Small handler for handling responses from ReadMe API v1.
 *
 * If we receive JSON errors, we throw an APIv1Error exception.
 *
 * If we receive non-JSON responses, we consider them errors and throw them.
 *
 * @deprecated This is for APIv1 only. Use {@link handleAPIv2Res} instead, if possible.
 */
export async function handleAPIv1Res(
  res: Response,
  /**
   * If omitted (or set to true), the function will return an `APIv1Error`
   * if the JSON body contains an `error` property. If set to false,
   * the function will return a resolved promise containing the JSON object.
   */
  rejectOnJsonError = true,
) {
  const contentType = res.headers.get('content-type') || '';
  const extension = mime.extension(contentType);
  debug(`received status code ${res.status} from ${res.url} with content type: ${contentType}`);
  if (extension === 'json') {
    // Just to be safe, we parse the response as text first in case the response is not valid JSON.
    const text = await res.text();
    debug(`received status code ${res.status} from ${res.url} with JSON response: ${redactResponseBody(text)}`);
    try {
      const body = JSON.parse(text) as any;
      if (body.error && rejectOnJsonError) {
        throw new APIv1Error(body);
      }
      return body;
    } catch (e) {
      if (e instanceof APIv1Error) {
        throw e;
      }
      debug(`received the following error when attempting to parse JSON response: ${e.message}`);
      throw new Error(
        'The ReadMe API responded with an unexpected error. Please try again and if this issue persists, get in touch with us at support@readme.io.',
        { cause: e },
      );
    }
  }
  if (res.status === SUCCESS_NO_CONTENT) {
    debug(`received status code ${res.status} from ${res.url} with no content`);
    return {};
  }
  // If we receive a non-JSON response, it's likely an error.
  // Let's debug the raw response body and throw it.
  const body = await res.text();
  debug(`received status code ${res.status} from ${res.url} with non-JSON response: ${redactResponseBody(body)}`);
  return Promise.reject(body);
}

/**
 * Small handler for handling responses from ReadMe API v2.
 *
 * If we receive JSON errors, we throw an APIError exception.
 *
 * If we receive non-JSON responses, we consider them errors and throw them.
 */
export async function handleAPIv2Res<R extends ResponseBody = ResponseBody, T extends Hook.Context = Hook.Context>(
  /**
   * `this` does not have to be a hook, it can also be a Command class.
   * This type ensures that `this` has the `config` and `debug` properties.
   */
  this: T,
  res: Response,
): Promise<R> {
  const contentType = res.headers.get('content-type') || '';
  const extension = mime.extension(contentType) || contentType.includes('json') ? 'json' : false;
  this.debug(`received status code ${res.status} from ${res.url} with content type: ${contentType}`);
  if (res.status === SUCCESS_NO_CONTENT) {
    // to prevent a memory leak, we should still consume the response body? even though we don't use it?
    // https://x.com/cramforce/status/1762142087930433999
    const body = await res.text();
    this.debug(`received status code ${res.status} from ${res.url} with no content: ${redactResponseBody(body)}`);
    return {} as R;
  } else if (extension === 'json') {
    // Just to be safe, we parse the response as text first in case the response is not valid JSON.
    const text = await res.text();
    this.debug(`received status code ${res.status} from ${res.url} with JSON response: ${redactResponseBody(text)}`);
    try {
      const body = JSON.parse(text) as R;
      if (!res.ok) {
        throw new APIv2Error(body as APIv2ErrorResponse);
      }
      return body;
    } catch (e) {
      if (e instanceof APIv2Error) {
        throw e;
      }
      this.debug(`received the following error when attempting to parse JSON response: ${e.message}`);
      throw new Error(
        'The ReadMe API responded with an unexpected error. Please try again and if this issue persists, get in touch with us at support@readme.io.',
        { cause: e },
      );
    }
  }

  // If we receive a non-JSON response, it's likely an error.
  // Let's debug the raw response body and throw it.
  const body = await res.text();
  this.debug(`received status code ${res.status} from ${res.url} with non-JSON response: ${redactResponseBody(body)}`);
  throw new Error(
    'The ReadMe API responded with an unexpected error. Please try again and if this issue persists, get in touch with us at support@readme.io.',
  );
}

/**
 * If you supply `undefined` or `null` to the `Headers` API,
 * it'll convert those to a string by default,
 * so we instead filter those out here.
 */
function filterOutFalsyHeaders(inputHeaders: Headers) {
  const headers = new Headers();

  for (const header of inputHeaders.entries()) {
    if (header[1] !== 'null' && header[1] !== 'undefined' && header[1].length > 0) {
      headers.set(header[0], header[1]);
    }
  }

  return headers;
}

/**
 * Returns the basic auth header and any other defined headers for use in `fetch` calls against ReadMe API v1.
 *
 * @deprecated This is for APIv1 only.
 */
export function cleanAPIv1Headers(
  key: string,
  /** used for `x-readme-header` */
  version?: string,
  headers: Headers = new Headers(),
) {
  const encodedKey = Buffer.from(`${key}:`).toString('base64');
  headers.set('Authorization', `Basic ${encodedKey}`);

  if (version) {
    headers.set('x-readme-version', version);
  }

  return filterOutFalsyHeaders(headers);
}

/**
 * Fetches the category and parent page mappings from the ReadMe API.
 * Used for migrating frontmatter in Guides pages to the new API v2 format.
 */
export async function fetchMappings(this: CommandClass['prototype']): Promise<Mappings> {
  if (!this.flags.key) {
    this.debug('no API key provided, skipping mappings fetch');
    return emptyMappings;
  }
  const mappings = await readmeAPIv1Fetch('/api/v1/migration', {
    method: 'get',
    headers: cleanAPIv1Headers(this.flags.key, undefined, new Headers({ Accept: 'application/json' })),
  })
    .then(res => {
      if (!res.ok) {
        this.debug(`received the following error when attempting to fetch mappings: ${res.status}`);
        return emptyMappings;
      }
      this.debug('received a successful response when fetching mappings');
      return res.json() as Promise<Mappings>;
    })
    .catch(e => {
      this.debug(`error fetching mappings: ${e}`);
      return emptyMappings;
    });

  return mappings;
}

/**
 * Fetches the schema for the current route from the OpenAPI description for ReadMe API v2.
 */
export function fetchSchema(
  this: APIv2PageCommands,
  /** For `pages` commands, whether the section holds guide or reference pages (if known). */
  sectionKind?: SectionKind,
): SchemaObject {
  if (this.route === 'pages') {
    // A section holds either guide or reference pages, and the Pages API accepts either shape. When
    // we don't know which kind of section this is we validate against the reference page shape,
    // which is a superset of the guide page shape, and leave the API to reject reference-only
    // attributes sent to a guide section.
    const { anyOf } =
      readmeAPIv2Oas.paths['/branches/{branch}/pages/{section}/{slug}'].patch.requestBody.content['application/json']
        .schema;

    const reference = anyOf.find(schema => 'api' in schema.properties) ?? anyOf[0];
    if (sectionKind === 'guide') {
      return anyOf.find(schema => schema !== reference) ?? reference;
    }

    return reference;
  }

  const oasPath =
    this.route === 'changelogs' ? '/changelogs/{identifier}' : (`/branches/{branch}/${this.route}/{slug}` as const);
  return readmeAPIv2Oas.paths[oasPath].patch.requestBody.content['application/json'].schema satisfies SchemaObject;
}
