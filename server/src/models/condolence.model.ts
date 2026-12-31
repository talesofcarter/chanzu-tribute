import { pool } from "../config/db.js";

export const PAGE_SIZE = 6;
type Row = { id: number; name: string; message: string; created_at: Date };
const toItem = (r: Row) => ({ id: r.id, name: r.name, message: r.message, createdAt: r.created_at.toISOString() });

export async function findPage(wanted: number) {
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
  const total: number = rows[0].total;
  return {
    items: rows.filter((r) => r.id !== null).map(toItem),
    page: rows[0].page as number,
    pageCount: Math.max(1, Math.ceil(total / PAGE_SIZE)),
    total,
  };
}
export type Page = Awaited<ReturnType<typeof findPage>>;

export async function create(requestId: string, name: string, message: string) {
  const { rows } = await pool.query<Row>(
    `insert into condolences (request_id, name, message) values ($1, $2, $3)
     on conflict (request_id) do update set request_id = excluded.request_id
     returning id, name, message, created_at`,
    [requestId, name, message],
  );
  return toItem(rows[0]);
}
