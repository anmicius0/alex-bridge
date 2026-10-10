import { readdir } from 'node:fs/promises';
import { relative, resolve, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';
import { glob } from 'astro/loaders';
import type { Loader, LoaderContext } from 'astro/loaders';

/**
 * Astro's glob loader returns before registering its watcher when a collection
 * starts empty. Watch for the first Markdown entry, then let glob own updates.
 */
export function contentGlob(base: string): Loader {
  const loader = glob({ pattern: '**/*.md', base });
  let pendingWatcher: LoaderContext['watcher'];
  let pendingHandler: ((path: string) => void) | undefined;

  return {
    ...loader,
    name: `empty-safe-${loader.name}`,
    async load(context) {
      await loader.load(context);
      const watcher = context.watcher;
      const baseUrl = new URL(base, context.config.root);
      const basePath = fileURLToPath(baseUrl);
      const hasMarkdown = await containsMarkdownFile(basePath);

      if (hasMarkdown) {
        // A file may arrive between glob's scan and watcher setup. Re-running
        // glob closes that small race and also installs its normal watcher.
        if (context.store.keys().length === 0) await loader.load(context);
        if (context.store.keys().length > 0) return;
      } else {
        for (const id of context.store.keys()) context.store.delete(id);
      }

      if (!watcher) return;

      if (pendingWatcher === watcher && pendingHandler) return;
      if (pendingWatcher && pendingHandler)
        pendingWatcher.off('add', pendingHandler);
      pendingWatcher = watcher;

      const watchForFirstEntry = (addedPath: string) => {
        if (!isWithinBase(addedPath, basePath)) return;
        if (!isMarkdownPath(relative(basePath, addedPath))) return;

        watcher.off('add', watchForFirstEntry);
        pendingHandler = undefined;
        void loader.load(context).catch((error: unknown) => {
          context.logger.error(
            `Unable to load first ${context.collection} entry: ${String(error)}`
          );
          pendingHandler = watchForFirstEntry;
          watcher.on('add', watchForFirstEntry);
        });
      };

      pendingHandler = watchForFirstEntry;
      watcher.add(basePath);
      watcher.on('add', watchForFirstEntry);
    },
  };
}

/** Pure seam guards behind the loader module's interface; unit-testable without a watcher. */
export function isWithinBase(addedPath: string, basePath: string): boolean {
  const localPath = relative(basePath, addedPath);
  if (
    isAbsolute(localPath) ||
    localPath === '..' ||
    localPath.startsWith(`..${process.platform === 'win32' ? '\\' : '/'}`)
  )
    return false;
  return true;
}

export function isMarkdownPath(localPath: string): boolean {
  return localPath.endsWith('.md');
}

async function containsMarkdownFile(directory: string): Promise<boolean> {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch {
    return false;
  }

  const subdirectories: string[] = [];
  for (const entry of entries) {
    if (entry.isFile() && entry.name.endsWith('.md')) return true;
    if (entry.isDirectory())
      subdirectories.push(resolve(directory, entry.name));
  }
  if (subdirectories.length === 0) return false;
  const results = await Promise.all(
    subdirectories.map((entryPath) => containsMarkdownFile(entryPath))
  );
  return results.some(Boolean);
}
