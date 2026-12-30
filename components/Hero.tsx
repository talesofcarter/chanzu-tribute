import { CalendarDays, Footprints } from "lucide-react";
import { button } from "./ui/button";
import PlayerCard from "./PlayerCard";

export default function Hero(): React.JSX.Element {
  return (
    <header
      className="relative overflow-hidden bg-lake py-12 text-chalk lg:flex lg:min-h-[calc(100svh-var(--spacing-nav))] lg:items-center"
      id="top"
    >
      <svg
        className="pointer-events-none absolute -top-10 -right-1/2 w-[130vw] max-w-3xl overflow-visible fill-none stroke-chalk stroke-2 opacity-30 *:[stroke-dasharray:1] motion-safe:*:animate-chalk md:-right-32"
        viewBox="0 0 400 400"
        aria-hidden="true"
      >
        <circle cx="200" cy="200" r="170" pathLength="1" />
        <path d="M-200 200H600" pathLength="1" />
      </svg>
      <div className="wrap relative grid items-center gap-12 md:grid-cols-[1.25fr_1fr]">
        <div>
          <p className="text-lg">Achanza. Jatugo. Master Ochang.</p>
          <h1 className="my-4 text-[clamp(3rem,9vw,6rem)] leading-none">
            Henry
            <br />
            Absalom
            <br />
            Chanzu
          </h1>
          <p className="mb-3">
            <time dateTime="1989-12-29">29 December 1989</time> –{" "}
            <time dateTime="2026-12-22">22 December 2026</time>
          </p>
          <p className="mb-7">
            A footballer from Ondiek Estate, Kisumu. He passed away suddenly,
            one week before his 37th birthday.
          </p>
          <div className="flex flex-wrap gap-3">
            <a className={button.primary} href="#journey">
              <Footprints size={20} aria-hidden />
              Follow His Journey
            </a>
            <a className={button.outline} href="#farewell">
              <CalendarDays size={20} aria-hidden />
              Funeral Arrangements
            </a>
          </div>
        </div>
        <PlayerCard />
      </div>
    </header>
  );
}
