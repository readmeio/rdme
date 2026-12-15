import type { FullExportResults } from '../../lib/exportDocs.js';

import BaseCommand from '../../lib/baseCommand.js';
import { args, summary, description, examples, flags } from '../../lib/exportCommandProperties.js';
import { exportDocs } from '../../lib/exportDocs.js';
import { sectionFlag } from '../../lib/flags.js';

export default class PagesExportCommand extends BaseCommand<typeof PagesExportCommand> {
  id = 'pages export' as const;

  route = 'pages' as const;

  static section = 'Pages' as const;

  static summary = summary(this.section);

  static description = description(this.section, 'pages');

  static args = args(this.section);

  static flags = { ...flags(this.section), section: sectionFlag };

  static examples = examples(this.section);

  async run(): Promise<FullExportResults> {
    return exportDocs.call(this);
  }
}
