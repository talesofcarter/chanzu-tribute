import { events } from "@/data/site";
import { formatDate } from "@/lib/dates";
import BackToTop from "./BackToTop";
import Reveal from "./Reveal";

const links = [
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "legacy", label: "Legacy" },
  { id: "farewell", label: "Farewell dates" },
  { id: "contact", label: "Condolences" },
] as const;
const full = { day: "numeric", month: "long", year: "numeric" } as const;
const row =
  "grid gap-3 border-t border-chalk/50 py-6 md:grid-cols-12 md:gap-8 md:py-8";
const heading = "mb-0 text-xl md:col-span-3 md:mb-0 md:text-2xl";
const link =
  "inline-flex min-h-11 items-center underline-offset-4 hover:underline";

export default function Footer(): React.JSX.Element {
  return (
    <footer className="bg-lake pt-section pb-[calc(9rem+env(safe-area-inset-bottom,0px))] md:pb-24 text-chalk">
      <div className="wrap">
        <div className="border-t-4 border-chalk py-10 text-center md:py-16">
          <Reveal>
            <p className="mx-auto max-w-none font-head text-[clamp(2.5rem,9vw,6rem)] leading-none font-semibold tracking-tight text-balance">
              Rest well, Achanza.{" "}
            </p>
          </Reveal>
          <Reveal delay={200}>
            <p className="mx-auto mt-6 font-head text-xl font-light md:text-2xl">
              Henry Absalom Chanzu{" "}
            </p>
          </Reveal>
          {/* His two dates, joined by one line, as at the top of the page. */}
          <div className="mx-auto mt-3 flex max-w-xl items-center gap-3 text-sm md:text-base">
            <time dateTime="1989-12-29">{formatDate("1989-12-29", full)}</time>
            <Reveal
              variant="grow-x"
              delay={500}
              className="h-px flex-1 origin-left bg-chalk/50"
            />
            <span className="sr-only">to</span>
            <time dateTime="2026-12-22">{formatDate("2026-12-22", full)}</time>
          </div>
        </div>

        <div className={row}>
          <h2 className={heading}>Farewell</h2>
          <ul className="grid gap-x-8 sm:grid-cols-3 md:col-span-9">
            {events.map((e, i) => (
              <li key={e.date}>
                <Reveal delay={i * 120}>
                  <a
                    className="group flex min-h-11 items-center justify-between gap-3 sm:block"
                    href="#farewell"
                  >
                    <span className="block font-head text-xl font-light sm:text-2xl md:text-3xl">
                      {formatDate(e.date, { day: "numeric", month: "long" })}
                    </span>
                    <span className="text-base underline-offset-4 group-hover:underline">
                      {e.title}
                    </span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <Reveal>
          <nav className={row} aria-labelledby="footer-nav">
            <h2 id="footer-nav" className={heading}>
              This page
            </h2>
            <ul className="flex flex-wrap gap-x-8 text-lg font-light md:col-span-9">
              {links.map(({ id, label }) => (
                <li key={id}>
                  <a className={link} href={`#${id}`}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>

        <div className="border-t-4 border-chalk pt-10 text-center md:pt-14">
          <Reveal>
            <p className="mx-auto font-head text-2xl leading-snug font-light text-balance md:text-3xl">
              Remembered by the Jo-Ondiek and Kisumu Day High School
              communities.{" "}
            </p>
          </Reveal>
          <div className="mt-10 border-t border-chalk/30 pt-3">
            <p className="mx-auto text-sm">
              Website by{" "}
              <a
                className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
                href="https://kelvinjuma.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
              >
                Kelvin Juma
              </a>
            </p>
          </div>
        </div>
      </div>
      <BackToTop />
    </footer>
  );
}
