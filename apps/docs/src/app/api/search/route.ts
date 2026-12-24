import { createFromSource } from 'fumadocs-core/search/server';

import { source } from '@/lib/source';

const MIN_TYPO_WORD_LENGTH = 6;

const exactSearch = createFromSource(source);
const typoSearch = createFromSource(source, { search: { tolerance: 2 } });

function mayContainTypo(query: string) {
  const words = query.match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];
  return (
    words.length > 0 && words.every(word => word.length >= MIN_TYPO_WORD_LENGTH)
  );
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  // Fumadocs would start a vector search, which fails without embeddings.
  url.searchParams.delete('mode');
  const searchRequest = new Request(url);

  const response = await exactSearch.GET(searchRequest);
  const results: unknown[] = await response.clone().json();
  const query = url.searchParams.get('query') ?? '';
  if (results.length > 0 || !mayContainTypo(query)) return response;

  // Allowing typos in short words would match unrelated ones.
  return typoSearch.GET(searchRequest);
}
