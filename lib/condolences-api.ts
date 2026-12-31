/**
 * Sample data layer. Replace the two function bodies with fetch calls later:
 *   GET  /api/condolences?page=<n>  -> { items, page, pageCount, total }
 *        Page 1 holds the oldest messages. Omit page to get the latest one.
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
  items: Condolence[]; // oldest first, at most PAGE_SIZE
  page: number;
  pageCount: number;
  total: number;
}

export const IS_SAMPLE = true;
export const PAGE_SIZE = 6;
const wait = () => new Promise((done) => setTimeout(done, 400));

const store: Condolence[] = Array.from({ length: 27 }, (_, i) => ({
  id: i + 1,
  name: `Sample name ${i + 1}`,
  message:
    i % 3 === 0
      ? "This is a longer placeholder message, used to check how several lines of text wrap and space on a phone and on a wide screen."
      : "This is a short placeholder message.",
  createdAt: "2026-12-31T09:00:00+03:00",
}));

export async function getCondolences(page?: number): Promise<Page> {
  await wait();
  const total = store.length;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const current = Math.min(Math.max(page ?? pageCount, 1), pageCount);
  const start = (current - 1) * PAGE_SIZE;
  return {
    items: store.slice(start, start + PAGE_SIZE),
    page: current,
    pageCount,
    total,
  };
}

export async function postCondolence(input: {
  name: string;
  message: string;
  website: string;
}): Promise<Condolence> {
  await wait();
  // Type "fail" as the message to preview the error state.
  if (input.message === "fail")
    throw new Error("Your message was not sent. Please try again.");
  const item = {
    id: store.length + 1,
    name: input.name,
    message: input.message,
    createdAt: new Date().toISOString(),
  };
  store.push(item);
  return item;
}
