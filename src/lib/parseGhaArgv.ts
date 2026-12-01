import stringArgv from 'string-argv';

/**
 * Parse the GitHub Action `rdme` input into argv.
 *
 * `string-argv` strips shell quotes, including quotes around `--flag=value`.
 * Return that result unchanged so quotes that belong to the value survive.
 * For example, `--title='"Hello"'` stays `--title="Hello"`.
 */
export function parseGhaArgv(input: string): string[] {
  return stringArgv(input);
}
