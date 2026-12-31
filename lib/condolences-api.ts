/**
 * Client for the Express API in /server.
 *   GET  /api/condolences?page=<n>  -> { items, page, pageCount, total }
 *   POST /api/condolences { name, message, website } -> 201 { item }
 *   errors -> 4xx/5xx { error: "Message for the visitor" }
 */
export interface Condolence {
  id: number;
  name: string;
  message: string;
  createdAt: string; // ISO 8601
}
export interface Page {
  items: Condolence[]; // newest first, at most PAGE_SIZE
  page: number;
  pageCount: number;
  total: number;
}

export const IS_SAMPLE = false;
export const PAGE_SIZE = 6;
const url = `${process.env.NEXT_API_URL ?? ""}/api/condolences`;

// The CDN may serve page 1 a few seconds stale; keep the visitor's own message on it.
let mine: Condolence | null = null;
// A retry of the same text reuses its key, so it is stored once.
let pending: { body: string; key?: string } | null = null;

async function call<T>(
  target: string,
  failure: string,
  init?: RequestInit,
): Promise<T> {
  let res: Response;
  try {
    res = await fetch(target, { ...init, signal: AbortSignal.timeout(10_000) });
  } catch {
    throw new Error(failure);
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.error ?? failure);
  return data as T;
}

export async function getCondolences(page = 1): Promise<Page> {
  const book = await call<Page>(
    `${url}?page=${page}`,
    "Messages did not load.",
  );
  if (book.page !== 1 || !mine || (book.items[0]?.id ?? 0) >= mine.id)
    return book;
  const total = book.total + 1;
  return {
    ...book,
    items: [mine, ...book.items].slice(0, PAGE_SIZE),
    total,
    pageCount: Math.ceil(total / PAGE_SIZE),
  };
}

export async function postCondolence(input: {
  name: string;
  message: string;
  website: string;
}): Promise<Condolence> {
  const body = JSON.stringify(input);
  if (pending?.body !== body) pending = { body, key: crypto.randomUUID?.() };
  const { item } = await call<{ item: Condolence }>(
    url,
    "Your message was not sent. Please try again.",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(pending.key && { "Idempotency-Key": pending.key }),
      },
      body,
    },
  );
  pending = null;
  mine = item;
  return item;
}
