import { createHmac, randomUUID } from "node:crypto";
import type { Request, Response } from "express";
import { env } from "../config/env.js";
import { create } from "../models/condolence.model.js";
import { hit } from "../models/rate-limit.model.js";
import { expirePages, getPage } from "../services/page-cache.js";
import { parseCondolence } from "../validators/condolence.validator.js";

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function list(req: Request, res: Response): Promise<void> {
  const { page = "1", ...extra } = req.query;
  // Unknown parameters would bypass the CDN cache.
  if (
    Object.keys(extra).length ||
    typeof page !== "string" ||
    !/^[1-9]\d{0,3}$/.test(page)
  ) {
    res.status(400).json({ error: "Invalid page." });
    return;
  }
  const data = await getPage(Number(page));
  res.set({
    "Access-Control-Allow-Origin": "*", // public data, safe for any cached copy
    "Cache-Control": "public, max-age=0, must-revalidate",
    "CDN-Cache-Control": "public, s-maxage=5, stale-while-revalidate=30",
  });
  res.json(data);
}

export async function submit(req: Request, res: Response): Promise<void> {
  const fail = (status: number, error: string) =>
    void res.status(status).json({ error });
  if (!env.origins.includes(req.get("origin") ?? ""))
    return fail(403, "Please sign the book from the memorial page.");
  if (!req.is("application/json") || !req.body)
    return fail(415, "Your message was not sent.");
  const input = parseCondolence(req.body);
  if ("error" in input) return fail(400, input.error);

  const ip = createHmac("sha256", env.ipHashSecret)
    .update(req.ip ?? "")
    .digest("hex");
  if ((await hit(ip, 600)) > 30) {
    res.set("Retry-After", "600");
    return fail(
      429,
      "Many messages came from your network. Please try again in 10 minutes.",
    );
  }
  const key = req.get("idempotency-key") ?? "";
  const item = await create(
    uuid.test(key) ? key : randomUUID(),
    input.name,
    input.message,
  );
  expirePages();
  res.status(201).set("Cache-Control", "no-store").json({ item });
}
