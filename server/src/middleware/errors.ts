import type { ErrorRequestHandler, RequestHandler } from "express";

export const notFound: RequestHandler = (_req, res) => void res.status(404).json({ error: "Not found." });

export const onError: ErrorRequestHandler = (error, req, res, next) => {
  if (res.headersSent) return next(error);
  const status = error.status >= 400 && error.status < 500 ? error.status : 503;
  if (status === 503) {
    console.error(req.method, req.path, error.message); // never log message bodies
    res.set("Retry-After", "5");
  }
  res.status(status).set("Cache-Control", "no-store")
    .json({ error: status === 503 ? "The book is busy. Please try again shortly." : "Your message was not sent." });
};
