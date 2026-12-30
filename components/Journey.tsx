"use client";
import { useEffect, useRef, useState } from "react";
import { createJourney, type JourneyControls } from "@/animations/journey";
import { chapters } from "@/data/site";

const passes = [
  "M150 370Q50 355 60 275",
  "M60 275Q200 280 240 165",
  "M240 165Q245 70 150 65",
];
const spots = [
  [150, 370],
  [60, 275],
  [240, 165],
  [150, 65],
];

export default function Journey(): React.JSX.Element {
  const ref = useRef<HTMLElement>(null);
  const api = useRef<JourneyControls | null>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (!ref.current) return;
    api.current = createJourney(ref.current, setActive);
    return () => api.current?.destroy();
  }, []);
  return (
    <section
      ref={ref}
      className="group bg-lake text-chalk data-live:h-[420vh]"
      id="journey"
      aria-labelledby="journey-title"
    >
      <div className="wrap py-8 group-data-live:sticky group-data-live:top-[calc(var(--spacing-nav)+env(safe-area-inset-top,0px))] group-data-live:flex group-data-live:h-[calc(100svh-var(--spacing-nav)-env(safe-area-inset-top,0px))] group-data-live:flex-col group-data-live:py-4 md:group-data-live:grid md:group-data-live:grid-cols-2 md:group-data-live:grid-rows-[auto_1fr_auto] md:group-data-live:gap-x-16">
        <h2 id="journey-title" className="mb-3 text-2xl md:text-5xl">
          One move, four passes of life
        </h2>
        <svg
          className="max-h-[60vh] w-full fill-none stroke-chalk stroke-3 group-data-live:min-h-0 group-data-live:flex-1 md:group-data-live:col-start-2 md:group-data-live:row-span-3 md:group-data-live:row-start-1 md:group-data-live:h-full md:group-data-live:max-h-none"
          viewBox="0 0 300 420"
          aria-hidden="true"
        >
          <g className="stroke-[1.5] opacity-30">
            <path d="M10 10H290V410H10ZM10 210H290M75 10V75H225V10M75 410V345H225V410" />
            <circle cx="150" cy="210" r="45" />
          </g>
          <g className="passes">
            {passes.map((d) => (
              <path key={d} pathLength={1} d={d} />
            ))}
          </g>
          <g className="fill-lake">
            {spots.map(([x, y]) => (
              <circle key={y} cx={x} cy={y} r="7" />
            ))}
          </g>
          <ellipse
            className="shadow fill-black stroke-none opacity-35"
            rx="9"
            ry="4"
          />
          <circle className="ball fill-murram" r="10" />
        </svg>
        <ol className="group-data-live:grid group-data-live:min-h-38 group-data-live:self-center">
          {chapters.map((c, n) => (
            <li
              key={c.pick}
              className={`py-3 group-data-live:[grid-area:1/1] motion-safe:transition-opacity ${n === active ? "" : "group-data-live:opacity-0"}`}
            >
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </li>
          ))}
        </ol>
        <div className="hidden gap-1 group-data-live:flex">
          {chapters.map((c, n) => (
            <button
              key={c.pick}
              type="button"
              aria-pressed={n === active}
              onClick={() => api.current?.goTo(n)}
              className="min-h-11 flex-1 cursor-pointer border-t-4 border-chalk/30 text-sm font-semibold aria-pressed:border-chalk"
            >
              {c.pick}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
