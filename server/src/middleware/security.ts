import cors from "cors";
import { rateLimit } from "express-rate-limit";
import helmet from "helmet";
import { env } from "../config/env.js";

export const headers = helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } });
export const crossOrigin = cors({ origin: env.origins, methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type", "Idempotency-Key"], maxAge: 86_400 });
// Per-instance flood guard. Generous: many phones share one IP on mobile networks.
export const floodGuard = rateLimit({ windowMs: 60_000, limit: 600, standardHeaders: "draft-8",
  legacyHeaders: false, message: { error: "Too many requests. Please wait a minute." } });
