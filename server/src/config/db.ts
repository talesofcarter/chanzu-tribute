import { attachDatabasePool } from "@vercel/functions";
import pg from "pg";
import { env } from "./env.js";

export const pool = new pg.Pool({
  connectionString: env.databaseUrl,
  max: 5, // per instance; Neon's pooler multiplexes across instances
  idleTimeoutMillis: 10_000,
  connectionTimeoutMillis: 5_000, // covers a Neon cold start
  query_timeout: 5_000,
});
pool.on("error", (e) => console.error("idle client error", e.message));
attachDatabasePool(pool);
