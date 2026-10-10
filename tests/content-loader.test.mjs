import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { mkdtemp, mkdir, writeFile, unlink, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { test } from 'node:test';
import {
  contentGlob,
  isMarkdownPath,
  isWithinBase,
} from '../src/lib/content-loader.ts';

async function fixture(watched = true) {
  const directory = await mkdtemp('/private/tmp/bridge-content-loader-');
  const base = join(directory, 'content');
  await mkdir(base);
  const entries = new Map();
  const watcher = new EventEmitter();
  watcher.add = () => watcher;
  const root = pathToFileURL(`${directory}/`);
  const context = {
    collection: 'file',
    config: {
      root,
      srcDir: new URL('src/', root),
      legacy: { collections: false },
    },
    logger: {
      warn() {},
      info() {},
      error(message) {
        throw new Error(message);
      },
    },
    store: {
      keys: () => [...entries.keys()],
      get: (id) => entries.get(id),
      has: (id) => entries.has(id),
      set: (entry) => entries.set(entry.id, entry),
      delete: (id) => entries.delete(id),
      clear: () => entries.clear(),
    },
    parseData: async ({ data }) => data,
    generateDigest: (content) => content,
    entryTypes: new Map([
      [
        '.md',
        {
          getEntryInfo: async ({ contents }) => ({
            body: contents,
            data: JSON.parse(contents),
          }),
        },
      ],
    ]),
    watcher: watched ? watcher : undefined,
  };
  return {
    directory,
    base,
    entries,
    context,
    watcher,
    loader: contentGlob('./content'),
  };
}

async function notify(watcher, event, path) {
  for (const listener of watcher.listeners(event)) await listener(path);
}
async function waitFor(check) {
  for (let attempt = 0; attempt < 100; attempt++) {
    if (check()) return;
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  assert.ok(check(), 'Content collection update completed');
}

test('isWithinBase returns true for paths inside the base directory', () => {
  assert.equal(isWithinBase('/content/blog/post.md', '/content/blog'), true);
  assert.equal(isWithinBase('/content/blog', '/content/blog'), true);
});

test('isWithinBase returns false for paths outside the base directory', () => {
  assert.equal(isWithinBase('/other/post.md', '/content/blog'), false);
  assert.equal(
    isWithinBase('/content/blog/../secret.md', '/content/blog'),
    false
  );
});

test('isMarkdownPath returns true only for .md files', () => {
  assert.equal(isMarkdownPath('post.md'), true);
  assert.equal(isMarkdownPath('post.mdx'), false);
  assert.equal(isMarkdownPath('post.txt'), false);
});

test('the first content entry appears in an initially empty collection without restarting', async () => {
  const f = await fixture();
  try {
    await f.loader.load(f.context);
    const path = join(f.base, 'first.md');
    await writeFile(
      path,
      JSON.stringify({ slug: 'first', title: 'First file' })
    );
    await notify(f.watcher, 'add', path);
    await waitFor(() => f.entries.has('first'));
    assert.equal(f.entries.get('first').data.title, 'First file');
    await writeFile(
      path,
      JSON.stringify({ slug: 'first', title: 'Edited file' })
    );
    await notify(f.watcher, 'change', path);
    await waitFor(() => f.entries.get('first')?.data.title === 'Edited file');
    await unlink(path);
    await notify(f.watcher, 'unlink', path);
    await f.loader.load(f.context);
    assert.equal(f.entries.size, 0);
  } finally {
    await rm(f.directory, { recursive: true, force: true });
  }
});

test('an empty collection clears cached deleted entries during production builds', async () => {
  const f = await fixture(false);
  try {
    f.entries.set('deleted', {
      id: 'deleted',
      data: { title: 'Deleted file' },
    });
    await f.loader.load(f.context);
    assert.equal(f.entries.size, 0);
  } finally {
    await rm(f.directory, { recursive: true, force: true });
  }
});

test('deleting the last entry and adding another keeps collection updates working', async () => {
  const f = await fixture();
  try {
    const first = join(f.base, 'first.md');
    await writeFile(first, JSON.stringify({ slug: 'first', title: 'First' }));
    await f.loader.load(f.context);
    assert.ok(f.entries.has('first'));
    await unlink(first);
    await notify(f.watcher, 'unlink', first);
    assert.equal(f.entries.size, 0);
    const second = join(f.base, 'second.md');
    await writeFile(
      second,
      JSON.stringify({ slug: 'second', title: 'Second' })
    );
    await notify(f.watcher, 'add', second);
    await waitFor(() => f.entries.has('second'));
  } finally {
    await rm(f.directory, { recursive: true, force: true });
  }
});
