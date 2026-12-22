import ChangelogUploadCommand from './commands/changelog/upload.js';
import ChangelogsCommand from './commands/changelogs.js';
import CustomPagesUploadCommand from './commands/custompages/upload.js';
import DocsExportCommand from './commands/docs/export.js';
import DocsMigrateCommand from './commands/docs/migrate.js';
import DocsUploadCommand from './commands/docs/upload.js';
import GlossaryExportCommand from './commands/glossary/export.js';
import GlossaryUploadCommand from './commands/glossary/upload.js';
import LoginCommand from './commands/login.js';
import LogoutCommand from './commands/logout.js';
import OpenAPIConvertCommand from './commands/openapi/convert.js';
import OpenAPIInspectCommand from './commands/openapi/inspect.js';
import OpenAPIReduceCommand from './commands/openapi/reduce.js';
import OpenAPIResolveCommand from './commands/openapi/resolve.js';
import OpenAPIUploadCommand from './commands/openapi/upload.js';
import OpenAPIValidateCommand from './commands/openapi/validate.js';
import PagesExportCommand from './commands/pages/export.js';
import PagesUploadCommand from './commands/pages/upload.js';
import RageCommand from './commands/rage.js';
import ReferenceExportCommand from './commands/reference/export.js';
import RefUploadCommand from './commands/reference/upload.js';
import WhoAmICommand from './commands/whoami.js';

export { default as createGHA } from './lib/hooks/createGHA.js';
export { default as prerun } from './lib/hooks/prerun.js';

/**
 * All the commands available in the CLI. We use the `explicit` command discovery strategy
 * so we can properly bundle the CLI for usage in GitHub Actions.
 *
 * Also, we use colon separators for subcommands below. This ensures that users can use both colons
 * and spaces when running subcommands. The documentation will always show spaces, but colons are
 * also supported.
 *
 * @see {@link https://oclif.io/docs/command_discovery_strategies/#explicit-strategy}
 */
export const COMMANDS = {
  'changelog:upload': ChangelogUploadCommand,

  /**
   * @deprecated
   */
  changelogs: ChangelogsCommand,

  'custompages:upload': CustomPagesUploadCommand,

  'docs:export': DocsExportCommand,
  'docs:migrate': DocsMigrateCommand,
  'docs:upload': DocsUploadCommand,

  'glossary:export': GlossaryExportCommand,
  'glossary:upload': GlossaryUploadCommand,

  login: LoginCommand,
  logout: LogoutCommand,

  'openapi:convert': OpenAPIConvertCommand,
  'openapi:inspect': OpenAPIInspectCommand,
  'openapi:reduce': OpenAPIReduceCommand,
  'openapi:resolve': OpenAPIResolveCommand,
  'openapi:upload': OpenAPIUploadCommand,
  'openapi:validate': OpenAPIValidateCommand,

  'pages:export': PagesExportCommand,
  'pages:upload': PagesUploadCommand,

  rage: RageCommand,

  'reference:export': ReferenceExportCommand,
  'reference:upload': RefUploadCommand,

  whoami: WhoAmICommand,
} as const;

export type CommandClass = (typeof COMMANDS)[keyof typeof COMMANDS];

/**
 * A type-safe way to get the command IDs in the CLI for a specific topic.
 *
 * @example type OpenAPIAction = CommandIdForTopic<'openapi'>;
 */
export type CommandIdForTopic<
  T extends 'openapi',
  U extends keyof typeof COMMANDS = keyof typeof COMMANDS,
> = U extends `${T}:${infer Suffix}` ? `${Suffix}` : never;

/**
 * Commands that leverage the APIv2 representations for uploading pages
 * (e.g., Guides, API Reference, etc.).
 *
 * Note that the `changelogs` command is not included here
 * because it is backed by APIv1.
 */
export type APIv2PageUploadCommands =
  | ChangelogUploadCommand
  | CustomPagesUploadCommand
  | DocsUploadCommand
  | PagesUploadCommand
  | RefUploadCommand;

/**
 * Commands that leverage the APIv2 representations for exporting pages (e.g., Guides, API
 * Reference, etc.).
 *
 */
export type APIv2PageExportCommands = DocsExportCommand | PagesExportCommand | ReferenceExportCommand;

/**
 * Commands that leverage the APIv2 representations for interfacing with pages
 * (e.g., Guides, API Reference, etc.).
 *
 * These commands can do more than just upload pages, but they are all backed by the APIv2 representations.
 */
export type APIv2PageCommands = APIv2PageUploadCommands | DocsMigrateCommand;

/**
 * Every command that deals with OpenAPI definitions.
 */
export type OpenAPICommands =
  | OpenAPIConvertCommand
  | OpenAPIInspectCommand
  | OpenAPIReduceCommand
  | OpenAPIResolveCommand
  | OpenAPIUploadCommand
  | OpenAPIValidateCommand;
