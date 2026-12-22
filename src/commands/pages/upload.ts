import type { FullUploadResults } from '../../lib/syncPagePath.js';

import BaseCommand from '../../lib/baseCommand.js';
import { branchFlag, keyFlag, sectionFlag } from '../../lib/flags.js';
import { args, baseFlags, description, examples, summary } from '../../lib/pageCommandProperties.js';
import syncPagePath from '../../lib/syncPagePath.js';

export default class PagesUploadCommand extends BaseCommand<typeof PagesUploadCommand> {
  id = 'pages upload' as const;

  route = 'pages' as const;

  static section = 'Pages' as const;

  static summary = summary(this.section);

  static description = description(this.section);

  static args = args(this.section);

  static examples = examples(this.section);

  static flags = { key: keyFlag, section: sectionFlag, ...branchFlag(), ...baseFlags(this.section) };

  async run(): Promise<FullUploadResults> {
    return syncPagePath.call(this);
  }
}
