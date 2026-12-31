import express from "express";
import { pool } from "./config/db.js";
import { env } from "./config/env.js";
import { notFound, onError } from "./middleware/errors.js";
import { crossOrigin, floodGuard, headers } from "./middleware/security.js";
import { condolenceRoutes } from "./routes/condolence.routes.js";

const app = express();
app.set("trust proxy", env.trustProxy);
app.use(headers, crossOrigin);
app.get(
  "/healthz",
  (_req, res) => void res.set("Cache-Control", "no-store").json({ ok: true }),
);
app.use(floodGuard);
app.use("/api/condolences", condolenceRoutes);
app.use(notFound);
app.use(onError);

export default app;

// Vercel imports the app; other hosts run it as a long-lived server.
if (!env.onVercel) {
  const server = app.listen({ port: env.port, backlog: 8192 });
  server.once("listening", () =>
    console.log(`Server is running on PORT ${env.port}`),
  );
  server.keepAliveTimeout = 65_000;
  server.headersTimeout = 66_000;
  server.requestTimeout = 15_000;
  process.once("SIGTERM", () => server.close(() => void pool.end()));
}
