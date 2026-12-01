import oxfmtConfig from '@readme/oxlint-config/oxfmt';
import { defineConfig } from 'oxfmt';

export default defineConfig(
  Object.assign(structuredClone(oxfmtConfig), {
    sortImports: {
      ...oxfmtConfig.sortImports,
    },
    ignorePatterns: [
      // invalid files
      'test/__fixtures__/invalid-json/yikes.json',

      // test result artifacts
      '.vitest/',
      'coverage/',

      // release build artifacts
      '.changeset/',
      'CHANGELOG.md',
      'dist/',
      'documentation/commands',
      'dist-gha/',
    ],
  }),
);
