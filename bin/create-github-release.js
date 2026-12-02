#! /usr/bin/env node

// @ts-check
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { isDirectRun } from './direct-run.js';
import { packageVersionAt, releaseCommitSha } from './major-version-tag.js';

/**
 * The changelog block changesets writes for one version, from `## <version>`
 * through the line before the next `## ` heading.
 *
 * @param {string} markdown
 * @param {string} version
 */
export function changelogSection(markdown, version) {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex(line => line === `## ${version}`);

  if (start === -1) return '';

  let end = lines.length;
  for (let index = start + 1; index < lines.length; index += 1) {
    if (lines[index].startsWith('## ')) {
      end = index;
      break;
    }
  }

  return lines.slice(start, end).join('\n').trim();
}

function releaseExists(tag) {
  try {
    execFileSync('gh', ['release', 'view', tag], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

/**
 * @param {string} commit
 * @param {string} file
 */
function fileAt(commit, file) {
  return execFileSync('git', ['show', `${commit}:${file}`], { encoding: 'utf8' });
}

function main() {
  const commit = releaseCommitSha(process.argv[2]);
  const version = packageVersionAt(commit);

  if (!version) {
    throw new Error(`Unable to read package.json at ${commit}.`);
  }

  const tag = `v${version}`;

  if (releaseExists(tag)) {
    // oxlint-disable-next-line no-console -- This file is a release executable.
    console.log(`Release ${tag} already exists`);
    return;
  }

  const notes = changelogSection(fileAt(commit, 'CHANGELOG.md'), version) || `Release ${version}`;
  const notesPath = path.join(mkdtempSync(path.join(tmpdir(), 'rdme-release-')), 'notes.md');
  writeFileSync(notesPath, `${notes}\n`);

  execFileSync('gh', ['release', 'create', tag, '--target', commit, '--title', tag, '--notes-file', notesPath], {
    stdio: 'inherit',
  });
}

if (isDirectRun(import.meta.url)) {
  main();
}
