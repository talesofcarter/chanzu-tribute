"use client";

const key =
  "grid h-11 min-w-11 cursor-pointer place-items-center px-2 tabular-nums underline-offset-8 hover:underline disabled:cursor-default disabled:opacity-50 disabled:hover:no-underline";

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
  // Five numbers at a time, keeping the current page near the middle.
  const start = Math.max(1, Math.min(page - 2, count - 4));
  const numbers = Array.from(
    { length: Math.min(5, count) },
    (_, i) => start + i,
  );

  return (
    <nav
      aria-label="Pages of the condolence book"
      className="mt-6 grid grid-cols-2 gap-2 border-t border-chalk/50 pt-3 text-base sm:flex sm:items-center sm:justify-center"
    >
      {page > 1 && (
        <button
          type="button"
          className={`${key} col-start-1 border border-chalk/50 sm:border-0`}
          disabled={busy}
          onClick={() => onTurn(page - 1)}
        >
          Previous
        </button>
      )}
      <div className="order-first col-span-2 grid auto-cols-fr grid-flow-col sm:order-none sm:flex sm:gap-2">
        {numbers.map((n) => (
          <button
            key={n}
            type="button"
            className={`${key} ${n === page ? "border-b-4 border-chalk font-bold" : ""}`}
            aria-label={`Page ${n}`}
            aria-current={n === page ? "page" : undefined}
            disabled={busy}
            onClick={() => onTurn(n)}
          >
            {n}
          </button>
        ))}
      </div>
      <button
        type="button"
        className={`${key} col-start-2 border border-chalk/50 font-semibold sm:border-0`}
        disabled={busy || page >= count}
        onClick={() => onTurn(page + 1)}
      >
        Next
      </button>
    </nav>
  );
}
