import { findPage, type Page } from "../models/condolence.model.js";

// Short cache: concurrent misses share one query; last good value survives a DB blip.
type Entry = { expires: number; load: Promise<Page>; last?: Page };
const cache = new Map<number, Entry>();

export function getPage(n: number): Promise<Page> {
  const hit = cache.get(n);
  if (hit && hit.expires > Date.now()) return hit.load;
  if (cache.size >= 500) cache.clear();
  const entry = { expires: Date.now() + 3_000, last: hit?.last } as Entry;
  entry.load = findPage(n).then(
    (page) => (entry.last = page),
    (error) => {
      if (entry.last) return entry.last;
      cache.delete(n);
      throw error;
    },
  );
  cache.set(n, entry);
  return entry.load;
}

export function expirePages(): void {
  for (const entry of cache.values()) entry.expires = 0;
}
