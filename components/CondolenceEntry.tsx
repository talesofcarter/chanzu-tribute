"use client";

import { useEffect, useRef, useState } from "react";
import type { Condolence } from "@/lib/condolences-api";
import { useReveal } from "@/hooks/useReveal";

const day = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  timeZone: "Africa/Nairobi",
});

export default function CondolenceEntry({
  item,
  lead,
  signed,
}: Readonly<{
  item: Condolence;
  lead: boolean;
  signed: boolean;
}>): React.JSX.Element {
  const text = useRef<HTMLParagraphElement>(null);
  const row = useRef<HTMLLIElement>(null);
  useReveal(row);
  const [open, setOpen] = useState(false);
  const [cut, setCut] = useState(false);

  // Offer "Read all" only when the message is really cut off at this width.
  useEffect(() => {
    const el = text.current;
    if (!el || open) return;
    const watcher = new ResizeObserver(() =>
      setCut(el.scrollHeight > el.clientHeight + 2),
    );
    watcher.observe(el);
    return () => watcher.disconnect();
  }, [open]);

  return (
    <li
      ref={row}
      className={`wrap-anywhere ${
        lead
          ? "border-t-4 border-chalk py-8 text-center md:py-12"
          : "grid gap-2 border-t border-chalk/50 py-5 md:grid-cols-12 md:gap-8 md:py-6"
      } ${signed ? "bg-night/20 px-4" : ""}`}
    >
      <div className={lead ? "" : "md:col-span-8 md:col-start-5"}>
        <p
          ref={text}
          className={`whitespace-pre-line ${
            lead
              ? "mx-auto max-w-3xl font-head text-xl leading-snug font-light text-balance sm:text-2xl md:text-4xl"
              : "max-w-none text-lg leading-relaxed font-light text-pretty"
          } ${open ? "" : lead ? "line-clamp-4" : "line-clamp-2"}`}
        >
          {item.message}
        </p>
        {(cut || open) && (
          <button
            type="button"
            aria-expanded={open}
            className="mt-1 min-h-11 cursor-pointer text-sm underline underline-offset-4"
            onClick={() => setOpen(!open)}
          >
            {open ? "Show less" : "Read all"}
          </button>
        )}
      </div>
      <div
        className={
          lead
            ? "mt-5"
            : "flex items-baseline gap-3 md:order-first md:col-span-3 md:block"
        }
      >
        <p
          className={`max-w-none font-head font-semibold ${lead ? "text-xl" : "text-lg"}`}
        >
          {item.name}
        </p>
        <time className="text-sm text-chalk/85" dateTime={item.createdAt}>
          {day.format(new Date(item.createdAt))}
        </time>
      </div>
    </li>
  );
}
