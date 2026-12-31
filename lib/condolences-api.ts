/**
 * Sample data layer. Replace the two function bodies with fetch calls later:
 *   GET  /api/condolences?before=<id>  -> { items, nextCursor }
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
  items: Condolence[];
  nextCursor: number | null;
}

export const IS_SAMPLE = true;
const SIZE = 10;
const wait = () => new Promise((done) => setTimeout(done, 600));

let store: Condolence[] = Array.from({ length: 24 }, (_, i) => {
  const id = 24 - i;
  return {
    id,
    name: `Sample name ${id}`,
    message:
      id % 3 === 0
        ? "This is a longer placeholder message, used to check how several lines of text wrap and space on a phone and on a wide screen."
        : "This is a short placeholder message.",
    createdAt: "2026-12-31T09:00:00+03:00",
  };
});

export async function getCondolences(before?: number): Promise<Page> {
  await wait();
  const older = store.filter((c) => !before || c.id < before);
  const items = older.slice(0, SIZE);
  return { items, nextCursor: older.length > SIZE ? items[SIZE - 1].id : null };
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
    id: (store[0]?.id ?? 0) + 1,
    name: input.name,
    message: input.message,
    createdAt: new Date().toISOString(),
  };
  store = [item, ...store];
  return item;
}
