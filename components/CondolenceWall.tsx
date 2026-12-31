"use client";

import { useEffect, useRef, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { PenLine } from "lucide-react";
import {
  getCondolences,
  IS_SAMPLE,
  type Condolence,
  type Page,
} from "@/lib/condolences-api";
import CondolenceDialog from "./CondolenceDialog";
import CondolenceEntry from "./CondolenceEntry";
import CondolencePager from "./CondolencePager";
import { button } from "./ui/button";

export default function CondolenceWall(): React.JSX.Element {
  const [book, setBook] = useState<Page | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [direction, setDirection] = useState(1);
  const [signed, setSigned] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const request = useRef(0);
  const wanted = useRef<number | undefined>(undefined);
  const touch = useRef<number | null>(null);

  useEffect(() => {
    getCondolences()
      .then(setBook, () => setFailed(true))
      .finally(() => setLoading(false));
  }, []);

  const turn = async (page?: number) => {
    const ticket = ++request.current; // a slower, older request is ignored
    wanted.current = page;
    setLoading(true);
    setFailed(false);
    try {
      const next = await getCondolences(page);
      if (ticket !== request.current) return;
      setDirection(book && next.page < book.page ? -1 : 1);
      setBook(next);
    } catch {
      if (ticket === request.current) setFailed(true);
    } finally {
      if (ticket === request.current) setLoading(false);
    }
  };

  const onSigned = (item: Condolence) => {
    setSigned(item.id);
    void turn(); // back to page 1, where the new message is
  };

  const swipe = (e: React.PointerEvent) => {
    const from = touch.current;
    touch.current = null;
    if (from === null || !book || loading) return;
    const moved = e.clientX - from;
    const page = book.page + (moved < 0 ? 1 : -1);
    if (Math.abs(moved) > 60 && page >= 1 && page <= book.pageCount)
      void turn(page);
  };

  const open = () => dialog.current?.showModal();
  const items = book?.items ?? [];

  return (
    <div className="mx-auto mt-6 max-w-4xl text-left">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-base">
          {book
            ? `${book.total.toLocaleString("en-KE")} ${book.total === 1 ? "message" : "messages"} in the book`
            : "Opening the book…"}
        </p>
        <button
          type="button"
          className={`${button.dark} w-full justify-center sm:w-auto`}
          onClick={open}
        >
          <PenLine size={18} aria-hidden />
          Sign the book
        </button>
      </div>
      {IS_SAMPLE && (
        <p className="mb-4 max-w-none border border-chalk/60 px-3 py-2 text-sm">
          Preview only: these are sample messages and nothing is saved.
        </p>
      )}
      <p className="text-base font-semibold" role="status">
        {signed !== null && "Thank you. Your message was received."}
      </p>

      <div
        aria-busy={loading}
        onPointerDown={(e) => {
          touch.current = e.pointerType === "touch" ? e.clientX : null;
        }}
        onPointerUp={swipe}
        className="mt-6 min-h-24 touch-pan-y overflow-hidden"
      >
        <MotionConfig reducedMotion="user">
          <motion.ul
            key={book?.page ?? 0}
            initial={{ x: direction * 16, opacity: 0 }}
            animate={{ x: 0, opacity: loading ? 0.45 : 1 }}
          >
            {/* The newest message on each page leads. */}
            {items.map((c, i) => (
              <CondolenceEntry
                key={c.id}
                item={c}
                lead={i === 0}
                signed={c.id === signed}
              />
            ))}
          </motion.ul>
        </MotionConfig>
        {book?.total === 0 && (
          <p className="max-w-none border-t border-chalk/25 py-8 text-center font-head text-xl font-light">
            No messages yet. Yours can be the first.
          </p>
        )}
      </div>

      {failed && (
        <div
          className="mt-6 flex items-center justify-between gap-3"
          role="alert"
        >
          <p>Messages did not load.</p>
          <button
            type="button"
            className={button.outline}
            onClick={() => turn(wanted.current)}
          >
            Try again
          </button>
        </div>
      )}
      {book && book.pageCount > 1 && (
        <CondolencePager
          page={book.page}
          count={book.pageCount}
          busy={loading}
          onTurn={turn}
        />
      )}
      <CondolenceDialog ref={dialog} onSigned={onSigned} />
    </div>
  );
}
