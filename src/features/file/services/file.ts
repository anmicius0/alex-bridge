import { getCollection, type CollectionEntry } from 'astro:content';
import { ErrorHandler } from '@lib/error-handler';

/**
 * Retrieves sorted files from the collection.
 */
export async function getSortedFiles(): Promise<CollectionEntry<'file'>[]> {
  const result = await ErrorHandler.safeExecute(
    function () {
      return getCollection('file');
    },
    { context: 'file/getSorted' }
  );

  return result.success && result.data
    ? result.data.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
    : [];
}

