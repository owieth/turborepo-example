import { createFromSource } from 'fumadocs-core/search/server';

import { source } from '@/lib/source';

const MIN_TYPO_WORD_LENGTH = 6;

const exactSearch = createFromSource(source);
const typoSearch = createFromSource(source, { search: { tolerance: 2 } });

function mayContainTypo(query: string) {
  return query
    .trim()
    .split(/\s+/)
    .every(word => word.length >= MIN_TYPO_WORD_LENGTH);
}

export async function GET(request: Request) {
  const response = await exactSearch.GET(request);
  const results: unknown[] = await response.clone().json();
  const query = new URL(request.url).searchParams.get('query') ?? '';
  if (results.length > 0 || !mayContainTypo(query)) return response;

  // Allowing typos in short words would match unrelated ones.
  return typoSearch.GET(request);
}
