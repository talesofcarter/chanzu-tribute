import { attachDatabasePool } from "@vercel/functions";
import pg from "pg";

export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  max: 5, // per instance; Neon's pooler multiplexes across instances
  idleTimeoutMillis: 10_000,
  connectionTimeoutMillis: 5_000, // covers a Neon cold start
  query_timeout: 5_000,
});
pool.on("error", (e) => console.error("idle client error", e.message));
attachDatabasePool(pool);

export const PAGE_SIZE = 6;
type Row = { id: number; name: string; message: string; created_at: Date };
const toItem = (r: Row) => ({ id: r.id, name: r.name, message: r.message, createdAt: r.created_at.toISOString() });

async function queryPage(wanted: number) {
  // One round trip: count, clamp the page, fetch it.
  const { rows } = await pool.query(
    `with t as (select count(*)::int as total from condolences where not hidden),
          p as (select total, least($1::int, greatest(ceil(total::numeric / $2::int)::int, 1)) as page from t)
     select p.total, p.page, c.* from p left join lateral (
       select id, name, message, created_at from condolences
       where not hidden order by id desc limit $2::int offset (p.page - 1) * $2::int
     ) c on true order by c.id desc`,
    [wanted, PAGE_SIZE],
  );
  const { total, page } = rows[0];
  return {
    items: rows.filter((r) => r.id !== null).map(toItem),
    page: page as number,
    pageCount: Math.max(1, Math.ceil(total / PAGE_SIZE)),
    total: total as number,
  };
}
type Page = Awaited<ReturnType<typeof queryPage>>;

// Short cache: concurrent misses share one query; last good value survives a DB blip.
const cache = new Map<number, { expires: number; load: Promise<Page>; last?: Page }>();
export function getPage(n: number): Promise<Page> {
  const hit = cache.get(n);
  if (hit && hit.expires > Date.now()) return hit.load;
  if (cache.size >= 500) cache.clear();
  const entry = { expires: Date.now() + 3_000, last: hit?.last } as { expires: number; load: Promise<Page>; last?: Page };
  entry.load = queryPage(n).then(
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

/** Shared across instances, unlike an in-memory counter. */
export async function hit(key: string, windowSeconds: number): Promise<number> {
  const { rows } = await pool.query(
    `insert into rate_limits (key, bucket)
     values ($1, to_timestamp(floor(extract(epoch from now()) / $2::int) * $2::int))
     on conflict (key, bucket) do update set hits = rate_limits.hits + 1
     returning hits`,
    [key, windowSeconds],
  );
  if (Math.random() < 0.01) {
    pool.query("delete from rate_limits where bucket < now() - interval '1 day'")
      .catch((e) => console.error("cleanup failed", e.message));
  }
  return rows[0].hits;
}

export async function addCondolence(requestId: string, name: string, message: string) {
  const { rows } = await pool.query<Row>(
    `insert into condolences (request_id, name, message) values ($1, $2, $3)
     on conflict (request_id) do update set request_id = excluded.request_id
     returning id, name, message, created_at`,
    [requestId, name, message],
  );
  for (const entry of cache.values()) entry.expires = 0;
  return toItem(rows[0]);
}
