import type { APIv2PageCommands } from '../../src/index.js';
import type { PageMetadata } from '../../src/lib/readPage.js';
import type { SchemaObject } from 'oas/types';

import crypto from 'node:crypto';
import fs from 'node:fs';
import fsPromises from 'node:fs/promises';

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import ChangelogUploadCommand from '../../src/commands/changelog/upload.js';
import CustomPagesUploadCommand from '../../src/commands/custompages/upload.js';
import DocsMigrateCommand from '../../src/commands/docs/migrate.js';
import DocsUploadCommand from '../../src/commands/docs/upload.js';
import PagesUploadCommand from '../../src/commands/pages/upload.js';
import RefUploadCommand from '../../src/commands/reference/upload.js';
import { fix, parse, writeFixes } from '../../src/lib/frontmatter.js';
import { emptyMappings, fetchSchema } from '../../src/lib/readmeAPIFetch.js';
import { findPages, readPage } from '../../src/lib/readPage.js';
import { setupOclifConfig } from '../helpers/oclif.js';

describe('#parse', () => {
  it('should return parsed frontmatter as a plain object', () => {
    const content = `---
slug: intro
title: Introduction
---
# Body`;

    expect(parse(content)).toStrictEqual({ slug: 'intro', title: 'Introduction' });
  });

  it('should return null and warn when no YAML frontmatter block is found', () => {
    const content = '# Title only\n\nNo frontmatter here.';

    expect(parse(content)).toBeNull();
  });

  it('should return null and error when YAML is invalid', () => {
    const content = `---
slug: [
  bad: yaml
---
`;

    expect(() => {
      parse(content);
    }).toThrow(/unexpected end of the stream within a flow collection/);
  });

  it('should return null when YAML parses to a non-object root (e.g. array)', () => {
    const content = `---
- one
- two
---
`;

    expect(parse(content)).toBeNull();
  });
});

describe('#fix (pages upload, section contents)', () => {
  let command: APIv2PageCommands;
  let schema: SchemaObject;

  beforeEach(async () => {
    const oclifConfig = await setupOclifConfig();
    command = new PagesUploadCommand([], oclifConfig);
    command.flags = { section: 'tutorials' } as PagesUploadCommand['flags'];
    schema = fetchSchema.call(command);
  });

  it('should validate against a single page shape instead of the API union', () => {
    expect(schema.anyOf).toBeUndefined();
    expect(schema.additionalProperties).toBe(false);
  });

  it('should accept reference page attributes since a section may hold reference pages', () => {
    const data = {
      title: 'Create an order',
      category: { uri: 'orders' },
      type: 'endpoint',
      api: { method: 'post', path: '/orders', uri: '/branches/stable/apis/orders.json' },
    };

    const result = fix.call(command, data, schema, emptyMappings);

    expect(result.hasIssues).toBe(false);
    expect(result.updatedData).toStrictEqual(data);
  });

  it('should still flag attributes that no page accepts', () => {
    const data = {
      title: 'Hello, world!',
      category: { uri: 'sup' },
      api_key: 'nope',
    };

    const result = fix.call(command, data, schema, emptyMappings);

    expect(result.hasIssues).toBe(true);
    expect(result.fixableErrorCount).toBe(1);
    expect(result.updatedData).toStrictEqual({ title: 'Hello, world!', category: { uri: 'sup' } });
  });

  it('should reject reference page attributes when the section holds guide pages', () => {
    const guideSchema = fetchSchema.call(command, 'guide');
    const data = {
      title: 'Create an order',
      category: { uri: 'orders' },
      api: { method: 'post', path: '/orders', uri: '/branches/stable/apis/orders.json' },
    };

    const result = fix.call(command, data, guideSchema, emptyMappings);

    expect(guideSchema.anyOf).toBeUndefined();
    expect(guideSchema.properties).not.toHaveProperty('api');
    expect(result.hasIssues).toBe(true);
    expect(result.updatedData).toStrictEqual({ title: 'Create an order', category: { uri: 'orders' } });
  });

  it('should point category and parent page URIs from the migration mappings at the section', () => {
    const data = {
      title: 'Hello, world!',
      category: '5f92cbf10cf217478ba93561',
      parentDoc: '5f92cbf10cf217478ba93562',
    };

    const result = fix.call(command, data, schema, {
      categories: { '5f92cbf10cf217478ba93561': '/branches/stable/categories/guides/Getting Started' },
      parentPages: { '5f92cbf10cf217478ba93562': '/branches/stable/guides/some-parent' },
    });

    expect(result.updatedData).toStrictEqual({
      title: 'Hello, world!',
      category: { uri: '/branches/stable/categories/tutorials/Getting Started' },
      parent: { uri: '/branches/stable/tutorials/some-parent' },
    });
  });

  it('should leave mapped slugs alone since they are built into URIs for the section on upload', () => {
    const data = { title: 'Hello, world!', category: '5f92cbf10cf217478ba93561' };

    const result = fix.call(command, data, schema, {
      categories: { '5f92cbf10cf217478ba93561': 'getting-started' },
      parentPages: {},
    });

    expect(result.updatedData).toStrictEqual({ title: 'Hello, world!', category: { uri: 'getting-started' } });
  });
});

describe.each([
  ['guides upload', DocsUploadCommand],
  ['guides migrate', DocsMigrateCommand],
  ['reference upload', RefUploadCommand],
  ['pages upload', PagesUploadCommand],
  ['changelog upload', ChangelogUploadCommand],
  ['custompages upload', CustomPagesUploadCommand],
] as const)('#fix (%s)', (_c, Command) => {
  let command: APIv2PageCommands;
  let schema: SchemaObject;

  beforeEach(async () => {
    const oclifConfig = await setupOclifConfig();
    command = new Command([], oclifConfig);
    if (command instanceof PagesUploadCommand) {
      command.flags = { section: 'tutorials' } as PagesUploadCommand['flags'];
    }

    schema = fetchSchema.call(command);
  });

  it('should do nothing for an empty object', () => {
    const data = {};

    const result = fix.call(command, data, schema, emptyMappings);

    expect(result.hasIssues).toBe(false);
    expect(result.updatedData).toStrictEqual(data);
  });

  it('should handle full category URIs', () => {
    const data = {
      title: 'Hello, world!',
      category: { uri: '/branches/stable/categories/guides/sup' },
    };

    const result = fix.call(command, data, schema, emptyMappings);

    expect(result.hasIssues).toBe(command.route === 'changelogs' || command.route === 'custom_pages');
    expect(result.updatedData).toMatchSnapshot();
  });

  it('should handle partial category URIs', () => {
    const data = {
      title: 'Hello, world!',
      category: { uri: 'sup' },
    };

    const result = fix.call(command, data, schema, emptyMappings);

    expect(result.hasIssues).toBe(command.route === 'changelogs' || command.route === 'custom_pages');
    expect(result.updatedData).toMatchSnapshot();
  });

  it('should handle full parent page URIs', () => {
    const data = {
      title: 'Hello, world!',
      parent: { uri: 'sup' },
    };

    const result = fix.call(command, data, schema, emptyMappings);

    expect(result.hasIssues).toBe(command.route === 'changelogs' || command.route === 'custom_pages');
    expect(result.updatedData).toMatchSnapshot();
  });

  it('should handle partial parent page URIs', () => {
    const data = {
      title: 'Hello, world!',
      category: '5f92cbf10cf217478ba93561',
    };

    const result = fix.call(command, data, schema, {
      categories: { '5f92cbf10cf217478ba93561': 'some-slug' },
      parentPages: {},
    });

    expect(result.hasIssues).toBe(true);
    expect(result.updatedData).toMatchSnapshot();
  });

  it('should fix legacy category id and use fallback mapping', () => {
    const data = {
      title: 'Hello, world!',
      category: '5f92cbf10cf217478ba93561',
    };

    const result = fix.call(command, data, schema, emptyMappings);

    expect(result.hasIssues).toBe(true);
    expect(result.updatedData).toMatchSnapshot();
  });

  it('should fix legacy category slug', () => {
    const data = {
      title: 'Hello, world!',
      categorySlug: 'some-slug',
    };

    const result = fix.call(command, data, schema, emptyMappings);

    expect(result.hasIssues).toBe(true);
    expect(result.updatedData).toMatchSnapshot();
  });

  it('should fix legacy parent page id and use mappings', () => {
    const data = {
      title: 'Hello, world!',
      parentDoc: '5f92cbf10cf217478ba93561',
    };

    const result = fix.call(command, data, schema, {
      categories: {},
      parentPages: { '5f92cbf10cf217478ba93561': 'some-slug' },
    });

    expect(result.hasIssues).toBe(true);
    expect(result.updatedData).toMatchSnapshot();
  });

  it('should delete legacy parent page id if no mapping is available', () => {
    const data = {
      title: 'Hello, world!',
      parentDoc: '5f92cbf10cf217478ba93561',
    };

    const result = fix.call(command, data, schema, emptyMappings);

    expect(result.hasIssues).toBe(true);
    expect(result.updatedData).toMatchSnapshot();
  });

  it('should fix legacy parent page slug', () => {
    const data = {
      title: 'Hello, world!',
      parentDocSlug: 'some-slug',
    };

    const result = fix.call(command, data, schema, emptyMappings);

    expect(result.hasIssues).toBe(true);
    expect(result.updatedData).toMatchSnapshot();
  });

  it('should fix excerpt', () => {
    const data = {
      title: 'Hello, world!',
      excerpt: 'This is an excerpt',
    };

    const result = fix.call(command, data, schema, emptyMappings);

    expect(result.hasIssues).toBe(true);
    expect(result.updatedData).toMatchSnapshot();
  });

  it('should fix position', () => {
    const data = {
      title: 'Hello, world!',
      order: 5,
    };

    const result = fix.call(command, data, schema, emptyMappings);

    expect(result.hasIssues).toBe(true);
    expect(result.updatedData).toMatchSnapshot();
  });

  it('should fix privacy (public)', () => {
    const data = {
      title: 'Hello, world!',
      hidden: false,
    };

    const result = fix.call(command, data, schema, emptyMappings);

    expect(result.hasIssues).toBe(true);
    expect(result.updatedData).toMatchSnapshot();
  });

  it('should fix privacy (public, `hidden` is a string)', () => {
    const data = {
      title: 'Hello, world!',
      hidden: 'false',
    };

    const result = fix.call(command, data, schema, emptyMappings);

    expect(result.hasIssues).toBe(true);
    expect(result.updatedData).toMatchSnapshot();
  });

  it('should fix privacy (anyone_with_link)', () => {
    const data = {
      title: 'Hello, world!',
      hidden: true,
    };

    const result = fix.call(command, data, schema, emptyMappings);

    expect(result.hasIssues).toBe(true);
    expect(result.updatedData).toMatchSnapshot();
  });

  it('should fix privacy (anyone_with_link, `hidden` is a string)', () => {
    const data = {
      title: 'Hello, world!',
      hidden: 'true',
    };

    const result = fix.call(command, data, schema, emptyMappings);

    expect(result.hasIssues).toBe(true);
    expect(result.updatedData).toMatchSnapshot();
  });

  it('should fix htmlmode (true)', () => {
    const data = {
      title: 'Hello, world!',
      htmlmode: true,
    };

    const result = fix.call(command, data, schema, emptyMappings);

    expect(result.hasIssues).toBe(true);
    expect(result.updatedData).toMatchSnapshot();
  });

  it('should fix htmlmode (false)', () => {
    const data = {
      title: 'Hello, world!',
      htmlmode: false,
    };

    const result = fix.call(command, data, schema, emptyMappings);

    expect(result.hasIssues).toBe(true);
    expect(result.updatedData).toMatchSnapshot();
  });

  it('should fix fullscreen', () => {
    const data = {
      title: 'Hello, world!',
      fullscreen: true,
    };

    const result = fix.call(command, data, schema, emptyMappings);

    expect(result.hasIssues).toBe(true);
    expect(result.updatedData).toMatchSnapshot();
  });

  it.todo('should fix metadata object');

  it('should fix legacy link object', () => {
    const data = {
      title: 'Hello, world!',
      type: 'link',
      link: {
        url: 'https://example.com',
        new_tab: true,
      },
    };

    const result = fix.call(command, data, schema, emptyMappings);

    expect(result.hasIssues).toBe(true);
    expect(result.updatedData).toMatchSnapshot();
  });

  it.todo('should fix content.next object');

  it('should fix multiple issues', () => {
    const data = {
      title: 'Hello, world!',
      category: '5f92cbf10cf217478ba93561',
      parentDocSlug: 'some-parent-slug',
      excerpt: 'This is an excerpt',
      content: {
        body: 'This is the body',
      },
      order: 7,
      hidden: true,
      slug: 'some-slug',
      htmlmode: false,
    };

    const result = fix.call(command, data, schema, {
      categories: { '5f92cbf10cf217478ba93561': 'some-category-slug' },
      parentPages: { '5f92cbf10cf217478ba93561': 'some-parent-slug' },
    });

    expect(result.hasIssues).toBe(true);
    expect(result.updatedData).toMatchSnapshot();
  });
});

describe('#fix (guides link merge)', () => {
  it('should merge a legacy link onto an existing content object', async () => {
    const oclifConfig = await setupOclifConfig();
    const command = new DocsUploadCommand([], oclifConfig);
    const schema = fetchSchema.call(command);
    const data = {
      title: 'Hello, world!',
      type: 'link',
      excerpt: 'Existing excerpt',
      link: {
        url: 'https://example.com',
        new_tab: true,
      },
    };

    const result = fix.call(command, data, schema, emptyMappings);

    expect(result.hasIssues).toBe(true);
    expect(result.updatedData).not.toHaveProperty('link');
    expect(result.updatedData.content).toStrictEqual({
      excerpt: 'Existing excerpt',
      link: { url: 'https://example.com', new_tab: true },
    });
  });
});

describe('#writeFixes', () => {
  let command: DocsUploadCommand;

  const mockPageData: PageMetadata = {
    content: 'some content',
    data: {
      updated: false,
    },
    filePath: 'docs/page.md',
    hash: '',
    slug: 'some-page',
  };

  beforeEach(async () => {
    const oclifConfig = await setupOclifConfig();
    command = new DocsUploadCommand([], oclifConfig);
    vi.spyOn(fs, 'existsSync').mockImplementation(() => false);
    vi.spyOn(fs, 'mkdirSync').mockImplementation(() => '');
    vi.spyOn(fs, 'writeFileSync').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should write changes', () => {
    writeFixes.call(command, mockPageData, { updated: true });

    expect(fs.writeFileSync).toHaveBeenCalledWith(mockPageData.filePath, expect.stringContaining('updated: true'), {
      encoding: 'utf-8',
    });
  });

  it('should not execute JavaScript embedded in page content', () => {
    const emitWarning = vi.spyOn(process, 'emitWarning').mockImplementation(() => {});
    const maliciousPageData = {
      ...mockPageData,
      content: `---javascript
({ malicious: process.emitWarning('JavaScript was executed') })
---
# Page content`,
    };

    writeFixes.call(command, maliciousPageData, { updated: true });

    expect(emitWarning).not.toHaveBeenCalled();
  });

  it('should write changes to current directory', () => {
    writeFixes.call(command, mockPageData, { updated: true }, '.');

    expect(fs.writeFileSync).toHaveBeenCalledWith(mockPageData.filePath, expect.stringContaining('updated: true'), {
      encoding: 'utf-8',
    });
  });

  it('should write changes to specified output directory', () => {
    writeFixes.call(command, mockPageData, { updated: true }, 'out');

    expect(fs.writeFileSync).toHaveBeenCalledWith('out/docs/page.md', expect.stringContaining('updated: true'), {
      encoding: 'utf-8',
    });
  });

  it('should write changes to specified output directory (with trailing slash)', () => {
    writeFixes.call(command, mockPageData, { updated: true }, 'out/');

    expect(fs.writeFileSync).toHaveBeenCalledWith('out/docs/page.md', expect.stringContaining('updated: true'), {
      encoding: 'utf-8',
    });
  });
});

describe('#readPage', () => {
  let command: DocsUploadCommand;

  beforeEach(async () => {
    const oclifConfig = await setupOclifConfig();
    command = new DocsUploadCommand([], oclifConfig);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should not execute JavaScript in frontmatter', () => {
    const maliciousContent = `---js
{
  title: "Test",
  malicious: (function() {
    // This should never execute
    return "executed";
  })()
}
---

# Page content`;

    const testFilePath = 'test-malicious.md';

    // Mock the file system to return our malicious content
    vi.spyOn(fs, 'readFileSync').mockReturnValue(maliciousContent);

    const result = readPage.call(command, testFilePath);

    // The data should be empty because we disabled the javascript engine
    // by providing a parse function that returns an empty object
    expect(result.data).toStrictEqual({});
    expect(result.content).toContain('# Page content');
  });

  it('should still parse regular YAML frontmatter', () => {
    const normalContent = `---
title: "Normal Page"
category: some-category
---

# Page content`;

    const testFilePath = 'test-normal.md';

    vi.spyOn(fs, 'readFileSync').mockReturnValue(normalContent);

    const result = readPage.call(command, testFilePath);

    expect(result.data).toStrictEqual({
      title: 'Normal Page',
      category: 'some-category',
    });
    expect(result.content).toContain('# Page content');
  });

  it('should use the frontmatter slug when present', () => {
    vi.spyOn(fs, 'readFileSync').mockReturnValue(`---
title: Custom
slug: custom-slug
---
`);

    const result = readPage.call(command, 'docs/Whatever.MD');

    expect(result.slug).toBe('custom-slug');
  });

  it('should fall back to the lowercased filename when no slug is set', () => {
    vi.spyOn(fs, 'readFileSync').mockReturnValue(`---
title: Custom
---
`);

    const result = readPage.call(command, 'docs/Getting-Started.MDX');

    expect(result.slug).toBe('getting-started');
  });

  it('should hash the raw file contents including frontmatter', () => {
    const raw = `---
title: Hashed
---
# Body`;
    vi.spyOn(fs, 'readFileSync').mockReturnValue(raw);

    const result = readPage.call(command, 'docs/hashed.md');

    expect(result.hash).toBe(crypto.createHash('sha1').update(raw).digest('hex'));
  });
});

describe('#findPages', () => {
  let command: DocsUploadCommand;

  beforeEach(async () => {
    const oclifConfig = await setupOclifConfig();
    command = new DocsUploadCommand([], oclifConfig);
    vi.spyOn(command, 'debug').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should throw a friendly error when the path does not exist', async () => {
    await expect(findPages.call(command, 'test/__fixtures__/does-not-exist')).rejects.toThrow(
      "Oops! We couldn't locate a file or directory at the path you provided.",
    );
  });

  it('should rethrow unexpected filesystem errors', async () => {
    const err = Object.assign(new Error('permission denied'), { code: 'EACCES' });
    vi.spyOn(fsPromises, 'stat').mockRejectedValue(err);

    await expect(findPages.call(command, 'docs')).rejects.toThrow(err);
  });

  it('should throw when a directory contains no matching files', async () => {
    await expect(findPages.call(command, 'test/__fixtures__/ref-oas')).rejects.toThrow(
      "The directory you provided (test/__fixtures__/ref-oas) doesn't contain any of the following file extensions: .markdown, .md, .mdx.",
    );
  });

  it('should throw when a single file has an invalid extension', async () => {
    await expect(findPages.call(command, 'test/__fixtures__/ref-oas/petstore.json')).rejects.toThrow(
      'Invalid file extension (.json). Must be one of the following: .markdown, .md, .mdx',
    );
  });

  it('should read a directory of markdown files', async () => {
    const pages = await findPages.call(command, 'test/__fixtures__/docs/new-docs');

    expect(pages).toHaveLength(1);
    expect(pages[0].slug).toBe('new-doc');
    expect(pages[0].filePath).toContain('new-doc.md');
  });
});
