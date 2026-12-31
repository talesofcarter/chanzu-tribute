"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const key =
  "grid h-11 min-w-11 cursor-pointer place-items-center rounded-full px-2 font-semibold tabular-nums hover:bg-white/15 disabled:cursor-default disabled:opacity-40";

export default function CondolencePager({
  page,
  count,
  busy,
  onTurn,
}: Readonly<{
  page: number;
  count: number;
  busy: boolean;
  onTurn: (page: number) => void;
}>): React.JSX.Element {
  const [drag, setDrag] = useState<number | null>(null);
  const numbers = [...new Set([1, page - 1, page, page + 1, count])]
    .filter((n) => n >= 1 && n <= count)
    .sort((a, b) => a - b);
  const release = () => {
    if (drag !== null && drag !== page) onTurn(drag);
    setDrag(null);
  };

  return (
    <nav aria-label="Pages of the condolence book" className="mt-7">
      {/* A touchline: slide the ball to reach any page quickly. */}
      {count > 5 && (
        <input
          type="range"
          min={1}
          max={count}
          value={drag ?? page}
          disabled={busy}
          aria-label="Jump to page"
          onChange={(e) => setDrag(Number(e.target.value))}
          onPointerUp={release}
          onKeyUp={release}
          onBlur={release}
          className="mb-2 h-11 w-full cursor-pointer appearance-none bg-linear-to-r from-chalk/60 to-chalk/60 bg-size-[100%_1px] bg-center bg-no-repeat [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-deep [&::-moz-range-thumb]:bg-chalk [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-deep [&::-webkit-slider-thumb]:bg-chalk"
        />
      )}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          className={key}
          aria-label="Earlier page"
          disabled={busy || page <= 1}
          onClick={() => onTurn(page - 1)}
        >
          <ChevronLeft aria-hidden />
        </button>
        <p className="text-base sm:hidden" aria-live="polite">
          Page {drag ?? page} of {count}
        </p>
        <ol className="hidden items-center gap-1 sm:flex">
          {numbers.map((n, i) => (
            <li key={n} className="flex items-center gap-1">
              {i > 0 && n - numbers[i - 1] > 1 && <span aria-hidden>…</span>}
              <button
                type="button"
                className={`${key} ${n === page ? "bg-chalk text-night hover:bg-chalk" : ""}`}
                aria-label={`Page ${n}`}
                aria-current={n === page ? "page" : undefined}
                disabled={busy}
                onClick={() => onTurn(n)}
              >
                {n}
              </button>
            </li>
          ))}
        </ol>
        <button
          type="button"
          className={key}
          aria-label="Later page"
          disabled={busy || page >= count}
          onClick={() => onTurn(page + 1)}
        >
          <ChevronRight aria-hidden />
        </button>
      </div>
    </nav>
  );
}
