"use client";

import { useState } from "react";
import { postCondolence, type Condolence } from "@/lib/condolences-api";
import { button } from "./ui/button";

const field =
  "block w-full border-b border-night/50 bg-transparent py-3 text-lg placeholder:text-night/65";
const blocked = /https?:|www\.|\.(com|net|org|ke|ly|me)\b|(\d[\s().-]*){9,}/i;
const empty = { name: "", message: "", website: "" };

export default function CondolenceDialog({
  ref,
  onSigned,
}: Readonly<{
  ref: React.RefObject<HTMLDialogElement | null>;
  onSigned: (item: Condolence) => void;
}>): React.JSX.Element {
  const [form, setForm] = useState(empty);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const change = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = form.name.trim();
    const message = form.message.trim();
    if (!name || message.length < 2)
      return setError("Enter your name and a message.");
    if (blocked.test(`${name} ${message}`))
      return setError("Please remove links and phone numbers.");
    setSending(true);
    setError("");
    try {
      const item = await postCondolence({ ...form, name, message });
      setForm(empty);
      ref.current?.close();
      onSigned(item);
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Your message was not sent.",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="sign-title"
      className="mx-0 mt-auto mb-0 max-h-[90dvh] w-full max-w-none overflow-y-auto border-t-8 border-murram bg-chalk px-5 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] text-left sm:m-auto sm:max-w-lg sm:p-6 text-night backdrop:bg-night/70 motion-safe:transition-[translate,opacity] motion-safe:duration-300 motion-safe:starting:open:translate-y-8 motion-safe:starting:open:opacity-0"
    >
      <div className="flex items-center justify-between gap-4">
        <h3 id="sign-title" className="mb-0">
          Sign the book
        </h3>
        <button
          type="button"
          className="min-h-11 cursor-pointer font-semibold underline"
          onClick={() => ref.current?.close()}
        >
          Close
        </button>
      </div>
      <form onSubmit={submit} className="mt-3 space-y-3">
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
          rows={4}
          maxLength={500}
          required
          value={form.message}
          onChange={change}
        />
        <input
          className="hidden"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          value={form.website}
          onChange={change}
        />
        <p className="ml-auto w-fit text-sm">{form.message.length}/500</p>
        <p className="text-sm">
          Your name and message are shown publicly on this page.
        </p>
        <p className="text-base font-semibold text-murram" role="alert">
          {error}
        </p>
        <button
          type="submit"
          className={`${button.dark} w-full justify-center`}
          disabled={sending}
        >
          {sending ? "Sending…" : "Send message"}
        </button>
      </form>
    </dialog>
  );
}
