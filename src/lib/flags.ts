import { Args, Flags } from '@oclif/core';

import isCI from './isCI.js';

export const branchFlag = (additionalDescription: string[] = []) => ({
  branch: Flags.string({
    aliases: ['version'],
    default: 'stable',
    deprecateAliases: true,
    description: ['Defaults to `stable` (i.e., your main project version).'].concat(additionalDescription).join(' '),
    summary: 'ReadMe project version',
  }),
});

/**
 * Used in any command where `github` is a `flag.
 */
export const githubFlag = Flags.boolean({
  description: 'Create a new GitHub Actions workflow for this command.',
  async parse(input) {
    if (isCI()) {
      throw new Error('The `--github` flag is only for usage in non-CI environments.');
    }
    return input;
  },
});

/**
 * Used in any command where `key` is a `flag.
 */
export const keyFlag = Flags.string({
  summary: 'ReadMe project API key',
  required: true,
  description:
    'An API key for your ReadMe project. Note that API authentication is required despite being omitted from the example usage. See our docs for more information: https://github.com/readmeio/rdme/tree/v10#authentication',
});

/**
 * Section directory names as the APIv2 Pages endpoints accept them.
 *
 * @see {@link https://docs.readme.com/main/reference/createpage}
 */
const sectionPattern = /^[a-z0-9][a-z0-9_-]{0,29}$/;

/**
 * Used in the `pages` family of commands to pick which section of the project to work with.
 */
export const sectionFlag = Flags.string({
  summary: 'ReadMe project section',
  description:
    'The directory name of the section in your ReadMe project to work with (e.g., `guides`, `reference`, or the directory of a section you have added to your project like `tutorials`).',
  required: true,
  async parse(input) {
    if (!sectionPattern.test(input)) {
      throw new Error(
        `Invalid section "${input}": a section must be between 1 and 30 characters long, contain only lowercase letters, numbers, hyphens, and underscores, and start with a letter or number.`,
      );
    }

    return input;
  },
});

/**
 * Used in the `openapi` family of commands where `title` is an option.
 */
export const titleFlag = Flags.string({
  description: 'An override value for the `info.title` field in the API definition',
});

/**
 * Used in the `openapi` family of commands.
 */
export const workingDirectoryFlag = Flags.string({
  aliases: ['workingDirectory'],
  deprecateAliases: true,
  description: 'Working directory (for usage with relative external references)',
});

export const specArg = Args.string({
  description:
    'A path to your API definition — either a local file path or a URL. If your working directory and all subdirectories contain a single OpenAPI file, you can omit the path.',
});
