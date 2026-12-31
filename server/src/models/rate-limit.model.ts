import { pool } from "../config/db.js";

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
