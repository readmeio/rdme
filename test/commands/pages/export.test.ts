import type { OclifOutput } from '../../helpers/oclif.js';

import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import nock from 'nock';
import { afterEach, beforeEach, beforeAll, describe, expect, it, vi } from 'vitest';

import DocsExportCommand from '../../../src/commands/docs/export.js';
import PagesExportCommand from '../../../src/commands/pages/export.js';
import ReferenceExportCommand from '../../../src/commands/reference/export.js';
import * as safePath from '../../../src/lib/safePath.js';
import { getAPIv2Mock } from '../../helpers/get-api-mock.js';
import { runCommand } from '../../helpers/oclif.js';

const key = 'rdme_123';
const authorization = `Bearer ${key}`;

function tempExportDir(): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'rdme-docs-export-test-'));
}

/**
 * - `route` is where pages are read from in the API.
 * - `section` is what categories are listed by and what category and parent page URIs contain.
 */
describe.each([
  ['docs', DocsExportCommand, { route: 'guides', section: 'guides', flags: [] }],
  ['reference', ReferenceExportCommand, { route: 'reference', section: 'reference', flags: [] }],
  ['pages', PagesExportCommand, { route: 'pages/tutorials', section: 'tutorials', flags: ['--section', 'tutorials'] }],
] as const)('rdme %s export', (_topic, Command, { route, section, flags }) => {
  let run: (args?: string[]) => OclifOutput;

  beforeAll(() => {
    const runWithoutFlags = runCommand(Command);
    run = (args?: string[]) => runWithoutFlags([...(args ?? []), ...flags]);
  });

  beforeEach(() => {
    vi.spyOn(fs, 'copyFileSync');
    vi.spyOn(fs, 'writeFileSync');
  });

  afterEach(() => {
    vi.restoreAllMocks();
    nock.cleanAll();
  });

  it('should error when folder arg is missing', async () => {
    const output = await run(['--key', key]);

    expect(output.error.message).toMatchInlineSnapshot(`
      "Missing 1 required arg:
      folder  Directory to write exported Markdown into.
      See more help with --help"
    `);
  });

  it('should download guides and restructure files', async () => {
    const tmpDir = tempExportDir();
    try {
      const mock = getAPIv2Mock({ authorization })
        .get(`/branches/stable/categories/${section}`)
        .reply(200, { data: [{ title: 'Main' }] })
        .get(`/branches/stable/categories/${section}/Main/pages`)
        .reply(200, { data: [{ slug: 'intro' }] })
        .get(`/branches/stable/${route}/intro`)
        .reply(200, {
          data: {
            slug: 'intro',
            title: 'Introduction',
            type: 'basic',
            content: { body: 'Hello world' },
            category: { uri: `https://api.readme.com/v2/branches/stable/categories/${section}/main` },
          },
        });

      await run([tmpDir, '--key', key]);

      expect(fs.writeFileSync).toHaveBeenCalledTimes(1);
      expect(fs.writeFileSync).toHaveBeenCalledWith(
        path.join(tmpDir, '.temp_download', 'intro.md'),
        expect.stringContaining(`---
category:
  uri: main
position: 0
slug: intro
title: Introduction
---
Hello world`),
        { encoding: 'utf-8' },
      );

      expect(fs.copyFileSync).toHaveBeenCalledTimes(1);
      expect(fs.copyFileSync).toHaveBeenCalledWith(
        path.join(tmpDir, '.temp_download', 'intro.md'),
        path.join(tmpDir, 'main', 'intro.md'),
      );

      mock.done();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('should use `index.md` for pages that have children', async () => {
    const tmpDir = tempExportDir();
    try {
      const mock = getAPIv2Mock({ authorization })
        .get(`/branches/stable/categories/${section}`)
        .reply(200, { data: [{ title: 'Docs' }] })
        .get(`/branches/stable/categories/${section}/Docs/pages`)
        .reply(200, { data: [{ slug: 'parent-doc' }, { slug: 'child-doc' }] })
        .get(`/branches/stable/${route}/parent-doc`)
        .reply(200, {
          data: {
            slug: 'parent-doc',
            title: 'Parent',
            type: 'basic',
            content: { body: 'Parent body' },
            category: { uri: `https://api.readme.com/v2/branches/stable/categories/${section}/docs` },
          },
        })
        .get(`/branches/stable/${route}/child-doc`)
        .reply(200, {
          data: {
            slug: 'child-doc',
            title: 'Child',
            type: 'basic',
            content: { body: 'Child body' },
            category: { uri: `https://api.readme.com/v2/branches/stable/categories/${section}/docs` },
            parent: { uri: `https://api.readme.com/v2/branches/stable/${section}/parent-doc` },
          },
        });

      await run([tmpDir, '--key', key]);

      expect(fs.writeFileSync).toHaveBeenCalledTimes(2);
      expect(fs.writeFileSync).toHaveBeenCalledWith(
        path.join(tmpDir, '.temp_download', 'parent-doc.md'),
        expect.stringContaining(`---
category:
  uri: docs
position: 0
slug: parent-doc
title: Parent
---
Parent body`),
        { encoding: 'utf-8' },
      );

      expect(fs.writeFileSync).toHaveBeenCalledWith(
        path.join(tmpDir, '.temp_download', 'child-doc.md'),
        expect.stringContaining(`---
category:
  uri: docs
parent:
  uri: parent-doc
position: 0
slug: child-doc
title: Child
---
Child body`),
        { encoding: 'utf-8' },
      );

      expect(fs.copyFileSync).toHaveBeenCalledTimes(2);
      expect(fs.copyFileSync).toHaveBeenCalledWith(
        path.join(tmpDir, '.temp_download', 'parent-doc.md'),
        path.join(tmpDir, 'docs', 'parent-doc', 'index.md'),
      );
      expect(fs.copyFileSync).toHaveBeenCalledWith(
        path.join(tmpDir, '.temp_download', 'child-doc.md'),
        path.join(tmpDir, 'docs', 'parent-doc', 'child-doc.md'),
      );

      mock.done();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('should not write outside the export directory when category URI contains path traversal', async () => {
    const tmpDir = tempExportDir();
    const parentDir = path.dirname(tmpDir);
    const escapeDir = path.join(parentDir, `escape-${randomUUID()}`);

    try {
      const evilCategory = '%2e%2e%2fescape';
      const mock = getAPIv2Mock({ authorization })
        .get(`/branches/stable/categories/${section}`)
        .reply(200, { data: [{ title: evilCategory }] })
        .get(`/branches/stable/categories/${section}/${encodeURIComponent(evilCategory)}/pages`)
        .reply(200, { data: [{ slug: 'rdme-cat-poc' }] })
        .get(`/branches/stable/${route}/rdme-cat-poc`)
        .reply(200, {
          data: {
            slug: 'rdme-cat-poc',
            title: 'PoC',
            type: 'basic',
            content: { body: 'TRAVERSAL POC FILE.' },
            category: { uri: `/branches/stable/categories/${section}/${evilCategory}` },
          },
        });

      const output = await run([tmpDir, '--key', key]);

      expect(fs.writeFileSync).not.toHaveBeenCalled();
      expect(fs.copyFileSync).not.toHaveBeenCalled();
      expect(fs.existsSync(escapeDir)).toBe(false);

      expect(output.stderr).toMatchSnapshot();
      expect(output.result).toMatchObject({ failed: ['rdme-cat-poc'] });

      mock.done();
    } finally {
      if (fs.existsSync(escapeDir)) {
        fs.rmSync(escapeDir, { recursive: true, force: true });
      }
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('should export empty non-link pages by default so parent grouping pages are not dropped', async () => {
    const tmpDir = tempExportDir();
    try {
      const mock = getAPIv2Mock({ authorization })
        .get(`/branches/stable/categories/${section}`)
        .reply(200, { data: [{ title: 'Model API' }] })
        .get(`/branches/stable/categories/${section}/${encodeURIComponent('Model API')}/pages`)
        .reply(200, { data: [{ slug: 'model-jobs' }] })
        .get(`/branches/stable/${route}/model-jobs`)
        .reply(200, {
          data: {
            slug: 'model-jobs',
            title: 'Model Jobs',
            type: 'basic',
            content: { body: null },
            category: { uri: `/branches/stable/categories/${section}/${encodeURIComponent('Model API')}` },
          },
        });

      const output = await run([tmpDir, '--key', key]);

      expect(output.error).toBeUndefined();
      expect(output.result).toMatchObject({ failed: [], skipped: 0 });
      expect(fs.writeFileSync).toHaveBeenCalledTimes(1);
      expect(fs.writeFileSync).toHaveBeenCalledWith(
        path.join(tmpDir, '.temp_download', 'model-jobs.md'),
        expect.stringContaining('slug: model-jobs'),
        { encoding: 'utf-8' },
      );
      expect(fs.copyFileSync).toHaveBeenCalledWith(
        path.join(tmpDir, '.temp_download', 'model-jobs.md'),
        path.join(tmpDir, 'Model API', 'model-jobs.md'),
      );

      mock.done();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('should still export empty link pages when --docs-only is set', async () => {
    const tmpDir = tempExportDir();
    try {
      const mock = getAPIv2Mock({ authorization })
        .get(`/branches/stable/categories/${section}`)
        .reply(200, { data: [{ title: 'Links' }] })
        .get(`/branches/stable/categories/${section}/Links/pages`)
        .reply(200, { data: [{ slug: 'external' }] })
        .get(`/branches/stable/${route}/external`)
        .reply(200, {
          data: {
            slug: 'external',
            title: 'External docs',
            type: 'link',
            content: {
              body: '',
              link: { url: 'https://example.com/docs', new_tab: true },
            },
            category: { uri: `https://api.readme.com/v2/branches/stable/categories/${section}/links` },
          },
        });

      const output = await run([tmpDir, '--key', key, '--docs-only']);

      expect(output.error).toBeUndefined();
      expect(output.result).toMatchObject({ failed: [], skipped: 0 });
      expect(fs.writeFileSync).toHaveBeenCalledTimes(1);
      expect(fs.writeFileSync).toHaveBeenCalledWith(
        path.join(tmpDir, '.temp_download', 'external.md'),
        expect.stringContaining('url: https://example.com/docs'),
        { encoding: 'utf-8' },
      );
      expect(fs.writeFileSync).toHaveBeenCalledWith(
        path.join(tmpDir, '.temp_download', 'external.md'),
        expect.stringContaining('type: link'),
        { encoding: 'utf-8' },
      );
      expect(fs.copyFileSync).toHaveBeenCalledWith(
        path.join(tmpDir, '.temp_download', 'external.md'),
        path.join(tmpDir, 'links', 'external.md'),
      );

      mock.done();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('should skip empty non-link pages when --docs-only is set', async () => {
    const tmpDir = tempExportDir();
    try {
      const mock = getAPIv2Mock({ authorization })
        .get(`/branches/stable/categories/${section}`)
        .reply(200, { data: [{ title: 'Model API' }] })
        .get(`/branches/stable/categories/${section}/${encodeURIComponent('Model API')}/pages`)
        .reply(200, { data: [{ slug: 'model-jobs' }] })
        .get(`/branches/stable/${route}/model-jobs`)
        .reply(200, {
          data: {
            slug: 'model-jobs',
            title: 'Model Jobs',
            type: 'basic',
            content: { body: null },
            category: { uri: `/branches/stable/categories/${section}/${encodeURIComponent('Model API')}` },
          },
        });

      const output = await run([tmpDir, '--key', key, '--docs-only']);

      expect(output.error).toBeUndefined();
      expect(output.result).toMatchObject({ completed: [], failed: [], skipped: 1 });
      expect(fs.writeFileSync).not.toHaveBeenCalled();
      expect(fs.copyFileSync).not.toHaveBeenCalled();

      mock.done();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('should nest children of skipped empty pages under the skipped page directory', async () => {
    const tmpDir = tempExportDir();
    try {
      const mock = getAPIv2Mock({ authorization })
        .get(`/branches/stable/categories/${section}`)
        .reply(200, { data: [{ title: 'Model API' }] })
        .get(`/branches/stable/categories/${section}/${encodeURIComponent('Model API')}/pages`)
        .reply(200, { data: [{ slug: 'model-jobs' }, { slug: 'update-model-job' }] })
        .get(`/branches/stable/${route}/model-jobs`)
        .reply(200, {
          data: {
            slug: 'model-jobs',
            title: 'Model Jobs',
            type: 'basic',
            content: { body: null },
            category: { uri: `/branches/stable/categories/${section}/${encodeURIComponent('Model API')}` },
          },
        })
        .get(`/branches/stable/${route}/update-model-job`)
        .reply(200, {
          data: {
            slug: 'update-model-job',
            title: 'Update model job',
            type: 'endpoint',
            content: { body: 'Updates the specified model job.' },
            category: { uri: `/branches/stable/categories/${section}/${encodeURIComponent('Model API')}` },
            parent: { uri: `/branches/stable/${section}/model-jobs` },
          },
        });

      const output = await run([tmpDir, '--key', key, '--docs-only']);

      expect(output.error).toBeUndefined();
      expect(output.result).toMatchObject({ failed: [], skipped: 1 });

      expect(fs.writeFileSync).toHaveBeenCalledTimes(1);
      expect(fs.copyFileSync).toHaveBeenCalledTimes(1);
      expect(fs.copyFileSync).toHaveBeenCalledWith(
        path.join(tmpDir, '.temp_download', 'update-model-job.md'),
        path.join(tmpDir, 'Model API', 'model-jobs', 'update-model-job.md'),
      );

      mock.done();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('should place children under their category when a parent page is missing entirely', async () => {
    const tmpDir = tempExportDir();
    try {
      const mock = getAPIv2Mock({ authorization })
        .get(`/branches/stable/categories/${section}`)
        .reply(200, { data: [{ title: 'Docs' }] })
        .get(`/branches/stable/categories/${section}/Docs/pages`)
        .reply(200, { data: [{ slug: 'orphan-doc' }] })
        .get(`/branches/stable/${route}/orphan-doc`)
        .reply(200, {
          data: {
            slug: 'orphan-doc',
            title: 'Orphan',
            type: 'basic',
            content: { body: 'Orphan body' },
            category: { uri: `https://api.readme.com/v2/branches/stable/categories/${section}/docs` },
            parent: { uri: `https://api.readme.com/v2/branches/stable/${section}/ghost-parent` },
          },
        });

      const output = await run([tmpDir, '--key', key]);

      expect(output.error).toBeUndefined();
      expect(output.stderr).toContain('Parent page "ghost-parent" was not exported');

      expect(fs.copyFileSync).toHaveBeenCalledTimes(1);
      expect(fs.copyFileSync).toHaveBeenCalledWith(
        path.join(tmpDir, '.temp_download', 'orphan-doc.md'),
        path.join(tmpDir, 'docs', 'orphan-doc.md'),
      );

      mock.done();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('should not write outside the export directory when slug contains path traversal', async () => {
    const tmpDir = tempExportDir();
    const parentDir = path.dirname(tmpDir);
    const evilDir = path.join(parentDir, `evil-${randomUUID()}`);

    try {
      const mock = getAPIv2Mock({ authorization })
        .get(`/branches/stable/categories/${section}`)
        .reply(200, { data: [{ title: 'Main' }] })
        .get(`/branches/stable/categories/${section}/Main/pages`)
        .reply(200, { data: [{ slug: '../../evil' }] })
        .get(`/branches/stable/${route}/${encodeURIComponent('../../evil')}`)
        .reply(200, {
          data: {
            slug: '../../evil',
            title: 'Evil',
            type: 'basic',
            content: { body: 'malicious body' },
            category: { uri: `https://api.readme.com/v2/branches/stable/categories/${section}/main` },
          },
        });

      const output = await run([tmpDir, '--key', key]);

      expect(fs.writeFileSync).not.toHaveBeenCalled();
      expect(fs.copyFileSync).not.toHaveBeenCalled();
      expect(fs.existsSync(evilDir)).toBe(false);

      expect(output.stderr).toMatchSnapshot();
      expect(output.result).toMatchObject({ failed: ['../../evil'] });

      mock.done();
    } finally {
      if (fs.existsSync(evilDir)) {
        fs.rmSync(evilDir, { recursive: true, force: true });
      }
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('should place circular parent chains under their category instead of aborting the export', async () => {
    const tmpDir = tempExportDir();
    try {
      const mock = getAPIv2Mock({ authorization })
        .get(`/branches/stable/categories/${section}`)
        .reply(200, { data: [{ title: 'Docs' }] })
        .get(`/branches/stable/categories/${section}/Docs/pages`)
        .reply(200, { data: [{ slug: 'page-a' }, { slug: 'page-b' }] })
        .get(`/branches/stable/${route}/page-a`)
        .reply(200, {
          data: {
            slug: 'page-a',
            title: 'Page A',
            type: 'basic',
            content: { body: 'A body' },
            category: { uri: `https://api.readme.com/v2/branches/stable/categories/${section}/docs` },
            parent: { uri: `https://api.readme.com/v2/branches/stable/${section}/page-b` },
          },
        })
        .get(`/branches/stable/${route}/page-b`)
        .reply(200, {
          data: {
            slug: 'page-b',
            title: 'Page B',
            type: 'basic',
            content: { body: 'B body' },
            category: { uri: `https://api.readme.com/v2/branches/stable/categories/${section}/docs` },
            parent: { uri: `https://api.readme.com/v2/branches/stable/${section}/page-a` },
          },
        });

      const output = await run([tmpDir, '--key', key]);

      expect(output.error).toBeUndefined();
      expect(output.stderr).toContain('Circular parent reference detected for slug "page-a"');
      expect(output.stderr).toContain('Circular parent reference detected for slug "page-b"');

      expect(fs.copyFileSync).toHaveBeenCalledTimes(2);
      expect(fs.copyFileSync).toHaveBeenCalledWith(
        path.join(tmpDir, '.temp_download', 'page-a.md'),
        path.join(tmpDir, 'docs', 'page-b', 'page-a', 'index.md'),
      );
      expect(fs.copyFileSync).toHaveBeenCalledWith(
        path.join(tmpDir, '.temp_download', 'page-b.md'),
        path.join(tmpDir, 'docs', 'page-a', 'page-b', 'index.md'),
      );

      mock.done();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('should skip a page when its parent URI decodes to an unsafe path segment', async () => {
    const tmpDir = tempExportDir();
    try {
      const mock = getAPIv2Mock({ authorization })
        .get(`/branches/stable/categories/${section}`)
        .reply(200, { data: [{ title: 'Main' }] })
        .get(`/branches/stable/categories/${section}/Main/pages`)
        .reply(200, { data: [{ slug: 'child' }] })
        .get(`/branches/stable/${route}/child`)
        .reply(200, {
          data: {
            slug: 'child',
            title: 'Child',
            type: 'basic',
            content: { body: 'Child body' },
            category: { uri: `https://api.readme.com/v2/branches/stable/categories/${section}/main` },
            parent: { uri: `/branches/stable/${section}/%2e%2e%2fescape` },
          },
        });

      const output = await run([tmpDir, '--key', key]);

      expect(fs.writeFileSync).not.toHaveBeenCalled();
      expect(fs.copyFileSync).not.toHaveBeenCalled();
      expect(output.stderr).toContain('Skipping page "child"');
      expect(output.stderr).toContain('invalid');
      expect(output.result).toMatchObject({ failed: ['child'] });

      mock.done();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('should remove the temporary download folder when the categories request fails', async () => {
    const tmpDir = tempExportDir();
    try {
      const mock = getAPIv2Mock({ authorization })
        .get(`/branches/stable/categories/${section}`)
        .reply(500, { title: 'Internal error' });

      const output = await run([tmpDir, '--key', key]);

      expect(output.error).toBeDefined();
      expect(fs.existsSync(path.join(tmpDir, '.temp_download'))).toBe(false);

      mock.done();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('should warn when downloaded files have no frontmatter or slug', async () => {
    const tmpDir = tempExportDir();
    try {
      vi.mocked(fs.writeFileSync).mockImplementation((file, data) => {
        const filePath = String(file);
        const fd = fs.openSync(filePath, 'w');
        fs.writeSync(fd, typeof data === 'string' ? data : String(data));
        fs.closeSync(fd);
        if (filePath.endsWith(`${path.sep}intro.md`)) {
          const tempFolder = path.dirname(filePath);
          for (const [name, contents] of [
            ['no-frontmatter.md', '# just a heading\n'],
            ['no-slug.md', '---\ntitle: Missing slug\n---\n'],
          ] as const) {
            const extra = fs.openSync(path.join(tempFolder, name), 'w');
            fs.writeSync(extra, contents);
            fs.closeSync(extra);
          }
        }
      });

      const mock = getAPIv2Mock({ authorization })
        .get(`/branches/stable/categories/${section}`)
        .reply(200, { data: [{ title: 'Main' }] })
        .get(`/branches/stable/categories/${section}/Main/pages`)
        .reply(200, { data: [{ slug: 'intro' }] })
        .get(`/branches/stable/${route}/intro`)
        .reply(200, {
          data: {
            slug: 'intro',
            title: 'Introduction',
            type: 'basic',
            content: { body: 'Hello world' },
            category: { uri: `https://api.readme.com/v2/branches/stable/categories/${section}/main` },
          },
        });

      const output = await run([tmpDir, '--key', key]);

      expect(output.error).toBeUndefined();
      expect(output.stderr).toContain('no frontmatter found');
      expect(output.stderr).toContain('No slug found');

      mock.done();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('should include markdown files found in subdirectories of the temp download folder', async () => {
    const tmpDir = tempExportDir();
    try {
      vi.mocked(fs.writeFileSync).mockImplementation((file, data) => {
        const filePath = String(file);
        const fd = fs.openSync(filePath, 'w');
        fs.writeSync(fd, typeof data === 'string' ? data : String(data));
        fs.closeSync(fd);
        if (filePath.endsWith(`${path.sep}intro.md`)) {
          const nestedDir = path.join(path.dirname(filePath), 'nested');
          fs.mkdirSync(nestedDir, { recursive: true });
          const extra = fs.openSync(path.join(nestedDir, 'nested-page.md'), 'w');
          fs.writeSync(extra, '---\nslug: nested-page\ntitle: Nested\n---\n');
          fs.closeSync(extra);
        }
      });

      const mock = getAPIv2Mock({ authorization })
        .get(`/branches/stable/categories/${section}`)
        .reply(200, { data: [{ title: 'Main' }] })
        .get(`/branches/stable/categories/${section}/Main/pages`)
        .reply(200, { data: [{ slug: 'intro' }] })
        .get(`/branches/stable/${route}/intro`)
        .reply(200, {
          data: {
            slug: 'intro',
            title: 'Introduction',
            type: 'basic',
            content: { body: 'Hello world' },
            category: { uri: `https://api.readme.com/v2/branches/stable/categories/${section}/main` },
          },
        });

      const output = await run([tmpDir, '--key', key]);

      expect(output.error).toBeUndefined();
      expect(fs.copyFileSync).toHaveBeenCalledWith(
        expect.stringContaining('nested-page.md'),
        expect.stringContaining('nested-page.md'),
      );

      mock.done();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('should refuse to restructure a file whose category path escapes the export directory', async () => {
    const tmpDir = tempExportDir();
    try {
      vi.mocked(fs.writeFileSync).mockImplementation((file, data) => {
        const filePath = String(file);
        const fd = fs.openSync(filePath, 'w');
        fs.writeSync(fd, typeof data === 'string' ? data : String(data));
        fs.closeSync(fd);
        if (filePath.endsWith(`${path.sep}intro.md`)) {
          const extra = fs.openSync(path.join(path.dirname(filePath), 'escape.md'), 'w');
          fs.writeSync(
            extra,
            `---
slug: escape
category:
  uri: ..
---
`,
          );
          fs.closeSync(extra);
        }
      });

      const mock = getAPIv2Mock({ authorization })
        .get(`/branches/stable/categories/${section}`)
        .reply(200, { data: [{ title: 'Main' }] })
        .get(`/branches/stable/categories/${section}/Main/pages`)
        .reply(200, { data: [{ slug: 'intro' }] })
        .get(`/branches/stable/${route}/intro`)
        .reply(200, {
          data: {
            slug: 'intro',
            title: 'Introduction',
            type: 'basic',
            content: { body: 'Hello world' },
            category: { uri: `https://api.readme.com/v2/branches/stable/categories/${section}/main` },
          },
        });

      const output = await run([tmpDir, '--key', key]);

      expect(output.error?.message).toBe('Refusing to write outside export directory: ../escape.md');

      mock.done();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('should throw when a downloaded file has unparseable frontmatter', async () => {
    const tmpDir = tempExportDir();
    try {
      vi.mocked(fs.writeFileSync).mockImplementation((file, data) => {
        const filePath = String(file);
        const fd = fs.openSync(filePath, 'w');
        fs.writeSync(fd, typeof data === 'string' ? data : String(data));
        fs.closeSync(fd);
        if (filePath.endsWith(`${path.sep}intro.md`)) {
          const extra = fs.openSync(path.join(path.dirname(filePath), 'bad-yaml.md'), 'w');
          fs.writeSync(extra, '---\nslug: [\n---\n');
          fs.closeSync(extra);
        }
      });

      const mock = getAPIv2Mock({ authorization })
        .get(`/branches/stable/categories/${section}`)
        .reply(200, { data: [{ title: 'Main' }] })
        .get(`/branches/stable/categories/${section}/Main/pages`)
        .reply(200, { data: [{ slug: 'intro' }] })
        .get(`/branches/stable/${route}/intro`)
        .reply(200, {
          data: {
            slug: 'intro',
            title: 'Introduction',
            type: 'basic',
            content: { body: 'Hello world' },
            category: { uri: `https://api.readme.com/v2/branches/stable/categories/${section}/main` },
          },
        });

      const output = await run([tmpDir, '--key', key]);

      expect(output.error?.message).toMatch(/Error parsing frontmatter in .*bad-yaml\.md/);

      mock.done();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('should skip a page when the temporary export path cannot be resolved', async () => {
    const tmpDir = tempExportDir();
    const originalResolve = safePath.resolvePathWithinRoot;
    vi.spyOn(safePath, 'resolvePathWithinRoot').mockImplementation((root, ...segments) => {
      if (String(root).includes('.temp_download') && String(segments[0]).endsWith('.md')) {
        return null;
      }
      return originalResolve(root, ...segments);
    });

    try {
      const mock = getAPIv2Mock({ authorization })
        .get(`/branches/stable/categories/${section}`)
        .reply(200, { data: [{ title: 'Main' }] })
        .get(`/branches/stable/categories/${section}/Main/pages`)
        .reply(200, { data: [{ slug: 'intro' }] })
        .get(`/branches/stable/${route}/intro`)
        .reply(200, {
          data: {
            slug: 'intro',
            title: 'Introduction',
            type: 'basic',
            content: { body: 'Hello world' },
            category: { uri: `https://api.readme.com/v2/branches/stable/categories/${section}/main` },
          },
        });

      const output = await run([tmpDir, '--key', key]);

      expect(output.error).toBeUndefined();
      expect(output.stderr).toContain('refused to write outside');
      expect(output.result).toMatchObject({ failed: ['intro'] });

      mock.done();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('should warn and continue when a category contains no pages', async () => {
    const tmpDir = tempExportDir();
    try {
      const mock = getAPIv2Mock({ authorization })
        .get(`/branches/stable/categories/${section}`)
        .reply(200, { data: [{ title: 'Empty' }] })
        .get(`/branches/stable/categories/${section}/Empty/pages`)
        .reply(200, { data: [] });

      const output = await run([tmpDir, '--key', key]);

      expect(output.error).toBeUndefined();
      expect(output.stderr).toContain('No pages found within the "Empty" category');
      expect(output.result).toMatchObject({ completed: [], failed: [], skipped: 0 });
      expect(fs.writeFileSync).not.toHaveBeenCalled();

      mock.done();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('should skip a page when its individual fetch fails and still export the rest', async () => {
    const tmpDir = tempExportDir();
    try {
      const mock = getAPIv2Mock({ authorization })
        .get(`/branches/stable/categories/${section}`)
        .reply(200, { data: [{ title: 'Main' }] })
        .get(`/branches/stable/categories/${section}/Main/pages`)
        .reply(200, { data: [{ slug: 'missing' }, { slug: 'intro' }] })
        .get(`/branches/stable/${route}/missing`)
        .reply(404, { title: 'Not found' })
        .get(`/branches/stable/${route}/intro`)
        .reply(200, {
          data: {
            slug: 'intro',
            title: 'Introduction',
            type: 'basic',
            content: { body: 'Hello world' },
            category: { uri: `https://api.readme.com/v2/branches/stable/categories/${section}/main` },
          },
        });

      const output = await run([tmpDir, '--key', key]);

      expect(output.error).toBeUndefined();
      expect(output.stderr).toContain('Failed to fetch page "missing"');
      expect(output.result).toMatchObject({ failed: ['missing'] });
      // A failed page fetch keeps already-downloaded files in the temp folder but
      // skips the final restructure so a partial export is not published.
      expect(fs.writeFileSync).toHaveBeenCalledTimes(1);
      expect(fs.copyFileSync).not.toHaveBeenCalled();

      mock.done();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});

describe('rdme pages export', () => {
  let run: (args?: string[]) => OclifOutput;

  beforeAll(() => {
    run = runCommand(PagesExportCommand);
  });

  beforeEach(() => {
    vi.spyOn(fs, 'copyFileSync');
    vi.spyOn(fs, 'writeFileSync');
  });

  afterEach(() => {
    vi.restoreAllMocks();
    nock.cleanAll();
  });

  it('should error when the --section flag is missing', async () => {
    const output = await run(['./tutorials', '--key', key]);

    expect(output.error?.message).toContain('Missing required flag section');
  });

  it.each(['../guides', 'Tutorials', '-tutorials', 'a'.repeat(31)])(
    'should reject a section of `%s` before making any requests',
    async section => {
      const output = await run(['./tutorials', '--key', key, '--section', section]);

      expect(output.error?.message).toContain(`Invalid section "${section}"`);
    },
  );

  it('should export a reference page from a section without any API-managed attributes', async () => {
    const tmpDir = tempExportDir();
    try {
      const mock = getAPIv2Mock({ authorization })
        .get('/branches/stable/categories/webhooks')
        .reply(200, { data: [{ title: 'Events' }] })
        .get('/branches/stable/categories/webhooks/Events/pages')
        .reply(200, { data: [{ slug: 'order-created' }] })
        .get('/branches/stable/pages/webhooks/order-created')
        .reply(200, {
          kind: 'reference',
          data: {
            slug: 'order-created',
            title: 'Order created',
            type: 'webhook',
            api: { method: 'post', path: '/order', schema: {}, uri: '/branches/stable/apis/orders.json' },
            content: { body: 'An order was created.' },
            category: { uri: '/branches/stable/categories/webhooks/events' },
            href: { dash: 'https://dash.readme.com', hub: 'https://example.readme.io' },
            links: { project: '/projects/me' },
            processing_status: 'done',
            renderable: { status: true },
            updated_at: '2026-12-01T00:00:00.000Z',
            uri: '/branches/stable/webhooks/order-created',
          },
        });

      const output = await run([tmpDir, '--key', key, '--section', 'webhooks']);

      expect(output.error).toBeUndefined();
      expect(fs.writeFileSync).toHaveBeenCalledWith(
        path.join(tmpDir, '.temp_download', 'order-created.md'),
        `---
category:
  uri: events
position: 0
slug: order-created
title: Order created
type: webhook
---
An order was created.`,
        { encoding: 'utf-8' },
      );

      expect(fs.copyFileSync).toHaveBeenCalledWith(
        path.join(tmpDir, '.temp_download', 'order-created.md'),
        path.join(tmpDir, 'events', 'order-created.md'),
      );

      mock.done();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('should not export `api_config` since uploads do not accept it', async () => {
    const tmpDir = tempExportDir();
    try {
      const mock = getAPIv2Mock({ authorization })
        .get('/branches/stable/categories/reference')
        .reply(200, { data: [{ title: 'Getting Started' }] })
        .get('/branches/stable/categories/reference/Getting%20Started/pages')
        .reply(200, { data: [{ slug: 'authentication' }] })
        .get('/branches/stable/pages/reference/authentication')
        .reply(200, {
          kind: 'reference',
          data: {
            slug: 'authentication',
            title: 'Authentication',
            type: 'api_config',
            api_config: 'authentication',
            content: { body: 'How to authenticate.' },
            category: { uri: '/branches/stable/categories/reference/getting-started' },
            uri: '/branches/stable/reference/authentication',
          },
        });

      const output = await run([tmpDir, '--key', key, '--section', 'reference']);

      expect(output.error).toBeUndefined();
      expect(fs.writeFileSync).toHaveBeenCalledWith(
        path.join(tmpDir, '.temp_download', 'authentication.md'),
        `---
category:
  uri: getting-started
position: 0
slug: authentication
title: Authentication
type: api_config
---
How to authenticate.`,
        { encoding: 'utf-8' },
      );

      mock.done();
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});
