const { DATABASE_URL, ALLOWED_ORIGINS, IP_HASH_SECRET, PORT, TRUST_PROXY, VERCEL } = process.env;
if (!DATABASE_URL || !ALLOWED_ORIGINS || !IP_HASH_SECRET) {
  throw new Error("Set DATABASE_URL, ALLOWED_ORIGINS and IP_HASH_SECRET");
}
export const env = {
  databaseUrl: DATABASE_URL,
  origins: ALLOWED_ORIGINS.split(",").map((o) => o.trim()),
  ipHashSecret: IP_HASH_SECRET,
  port: Number(PORT ?? 4000),
  trustProxy: Number(TRUST_PROXY ?? 1),
  onVercel: Boolean(VERCEL),
};
