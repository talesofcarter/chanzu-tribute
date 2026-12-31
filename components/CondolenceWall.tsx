"use client";

import { useEffect, useState } from "react";
import {
  getCondolences,
  postCondolence,
  IS_SAMPLE,
  type Condolence,
  type Page,
} from "@/lib/condolences-api";
import { button } from "./ui/button";

const field =
  "block w-full border-b border-chalk/60 bg-transparent py-3 text-lg placeholder:text-chalk/75";
const blocked = /https?:|www\.|\.(com|net|org|ke|ly|me)\b|(\d[\s().-]*){9,}/i;
const day = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  timeZone: "Africa/Nairobi",
});
const empty = { name: "", message: "", website: "" };

export default function CondolenceWall(): React.JSX.Element {
  const [form, setForm] = useState(empty);
  const [items, setItems] = useState<Condolence[]>([]);
  const [cursor, setCursor] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [sending, setSending] = useState(false);
  const [note, setNote] = useState("");

  const add = (page: Page) => {
    setItems((old) => [
      ...old,
      ...page.items.filter((c) => !old.some((o) => o.id === c.id)),
    ]);
    setCursor(page.nextCursor);
  };

  const load = async (before?: number) => {
    setLoading(true);
    setFailed(false);
    try {
      add(await getCondolences(before));
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCondolences()
      .then(add, () => setFailed(true))
      .finally(() => setLoading(false));
  }, []);

  const change = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = form.name.trim();
    const message = form.message.trim();
    if (!name || message.length < 2)
      return setNote("Enter your name and a message.");
    if (blocked.test(`${name} ${message}`))
      return setNote("Please remove links and phone numbers.");
    setSending(true);
    setNote("");
    try {
      const item = await postCondolence({
        name,
        message,
        website: form.website,
      });
      setItems((old) => [item, ...old]);
      setForm(empty);
      setNote("Thank you. Your message was received.");
    } catch (error) {
      setNote(
        error instanceof Error ? error.message : "Your message was not sent.",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto mt-8 max-w-xl">
      {IS_SAMPLE && (
        <p className="mx-auto mb-6 border border-chalk/60 p-3 text-sm">
          Preview only: these are sample messages and nothing is saved.
        </p>
      )}
      <form onSubmit={submit} className="space-y-4 text-left">
        <input
          className={field}
          name="name"
          aria-label="Your name"
          placeholder="Your name"
          maxLength={60}
          required
          autoComplete="name"
          value={form.name}
          onChange={change}
        />
        <textarea
          className={field}
          name="message"
          aria-label="Your message"
          placeholder="Your memory of Henry"
          rows={3}
          maxLength={500}
          required
          value={form.message}
          onChange={change}
        />
        <p className="ml-auto w-fit text-sm">{form.message.length}/500</p>
        <input
          className="hidden"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          value={form.website}
          onChange={change}
        />
        <div className="text-center">
          <button type="submit" className={button.dark} disabled={sending}>
            {sending ? "Sending…" : "Send message"}
          </button>
          <p className="mx-auto mt-3 text-base" role="status">
            {note}
          </p>
          <p className="mx-auto text-sm">
            Your name and message are shown publicly on this page.
          </p>
        </div>
      </form>

      <ul className="mt-10 divide-y divide-chalk/30">
        {items.map((c) => (
          <li key={c.id} className="py-6 wrap-anywhere">
            <p className="mx-auto text-lg leading-relaxed font-light whitespace-pre-line">
              {c.message}
            </p>
            <p className="mx-auto mt-2 text-sm font-semibold">
              {c.name}, {day.format(new Date(c.createdAt))}
            </p>
          </li>
        ))}
      </ul>

      <div aria-live="polite">
        {loading && <p className="mx-auto py-4">Loading messages…</p>}
        {!loading && !failed && items.length === 0 && (
          <p className="mx-auto py-4">
            No messages yet. Yours can be the first.
          </p>
        )}
        {failed && <p className="mx-auto py-4">Messages did not load.</p>}
      </div>
      {!loading && (failed || cursor !== null) && (
        <button
          type="button"
          className={button.outline}
          onClick={() => load(cursor ?? undefined)}
        >
          {failed ? "Try again" : "Read more messages"}
        </button>
      )}
    </div>
  );
}
