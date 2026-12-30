"use client";
import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import gsap from "gsap";
import { events, player } from "@/data/site";
import { useKenyaToday } from "@/hooks/useKenyaToday";
import { dayStatus, formatDate } from "@/lib/dates";
import { button } from "./ui/button";

const nicknames = ["Achanza.", "Jatugo.", "Master Ochang."];
const short = { day: "numeric", month: "short", year: "numeric" } as const;

function NameWord({
  children,
}: Readonly<{ children: string }>): React.JSX.Element {
  return (
    <span className="mb-[-0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom md:block">
      <span className="name-word block">{children}</span>
    </span>
  );
}

/** The centre circle is his player card: each arc's length is one stat. */
function CentreCircle(): React.JSX.Element {
  return (
    <figure className="relative size-[100cqmin]">
      <div className="portrait absolute inset-[16.5%] overflow-hidden rounded-full">
        <Image
          src={player.portrait}
          alt="Placeholder for Henry’s portrait"
          fill
          preload
          sizes="(min-width: 768px) 360px, 70vw"
          className="object-cover"
        />
      </div>
      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 size-full overflow-visible fill-none"
        aria-hidden="true"
      >
        {player.stats.map(({ label, value }, i) => {
          const turn = `rotate(${i * 60 - 118} 200 200)`;
          const angle = (i * Math.PI) / 3;
          const x = Math.round(200 + 182 * Math.sin(angle));
          const y = Math.round(200 - 182 * Math.cos(angle));
          return (
            <g key={label}>
              <circle
                cx="200"
                cy="200"
                r="145"
                pathLength="360"
                strokeDasharray="56 304"
                transform={turn}
                className="stroke-chalk/20 stroke-2"
              />
              <circle
                cx="200"
                cy="200"
                r="145"
                pathLength="360"
                strokeDasharray={`${(56 * value) / 100} 360`}
                transform={turn}
                className="arc stroke-chalk stroke-7"
              />
              <g
                textAnchor="middle"
                className="stat fill-chalk stroke-lake stroke-8 [paint-order:stroke]"
              >
                <text x={x} y={y - 2} className="text-[24px] font-bold">
                  {value}
                </text>
                <text x={x} y={y + 17} className="text-[18px]">
                  {label}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
      <figcaption className="sr-only">
        {player.name}:{" "}
        {player.stats.map((s) => `${s.label} ${s.value}`).join(", ")}
      </figcaption>
    </figure>
  );
}

function ArrangementsLink(): React.JSX.Element {
  const today = useKenyaToday();
  const next = today
    ? events.find((e) => dayStatus(e.date, today) !== "past")
    : undefined;
  let when = "";
  if (today && next) {
    const status = dayStatus(next.date, today);
    when =
      status === "today"
        ? "today"
        : status === "tomorrow"
          ? "tomorrow"
          : `on ${formatDate(next.date, { day: "numeric", month: "long" })}`;
  }
  return (
    <a
      className={`${button.primary} flex-col justify-center gap-0! px-3! leading-snug`}
      href="#farewell"
    >
      Funeral Arrangements
      {next && (
        <span className="text-sm font-normal">
          {next.title} {when}
        </span>
      )}
    </a>
  );
}

export default function Hero(): React.JSX.Element {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Kick-off: halfway line, portrait, then each stat is chalked round the circle.
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".halfway", { scale: 0, duration: 1, ease: "power2.inOut" }, 0)
        .from(".name-word", { yPercent: 115, duration: 1, stagger: 0.12 }, 0.2)
        .from(".portrait", { scale: 0.85, opacity: 0, duration: 1 }, 0.4)
        .from(
          ".arc",
          {
            attr: { "stroke-dasharray": "0 360" },
            duration: 0.7,
            stagger: 0.12,
          },
          0.8,
        )
        .from(".stat", { opacity: 0, duration: 0.4, stagger: 0.12 }, 1);
    });
    return () => mm.revert();
  }, []);

  return (
    <header
      ref={root}
      id="top"
      className="h-svh min-h-136 overflow-hidden bg-lake text-chalk md:min-h-88"
    >
      <MotionConfig reducedMotion="user">
        <div className="wrap flex h-full flex-col gap-3 pt-[calc(1.25rem+env(safe-area-inset-top,0px))] pb-[calc(5rem+env(safe-area-inset-bottom,0px))] text-center md:grid md:grid-cols-[1fr_1.3fr_1fr] md:grid-rows-[minmax(0,1fr)] md:items-center md:gap-8 md:pb-16">
          <div className="md:text-right">
            <h1 className="text-[clamp(2rem,min(10vw,7svh),3.25rem)] md:text-[clamp(2.25rem,min(6vw,12svh),4.5rem)]">
              <NameWord>Henry</NameWord> <NameWord>Absalom</NameWord>{" "}
              <span className="block">
                <NameWord>Chanzu</NameWord>
              </span>
            </h1>
            <motion.p
              className="mx-auto mt-2 flex flex-wrap justify-center gap-x-2 text-base md:mr-0 md:justify-end"
              initial="out"
              animate="in"
              transition={{ delayChildren: 1.2, staggerChildren: 0.35 }}
            >
              {nicknames.map((n) => (
                <motion.span
                  key={n}
                  variants={{ out: { opacity: 0 }, in: { opacity: 1 } }}
                >
                  {n}
                </motion.span>
              ))}
            </motion.p>
          </div>

          <div className="relative min-h-0 flex-1 self-stretch">
            <div
              aria-hidden
              className="halfway absolute top-1/2 -right-5 -left-5 h-px bg-chalk/30 md:inset-y-0 md:right-auto md:left-1/2 md:h-auto md:w-px"
            />
            <div className="relative grid size-full place-items-center @container-size">
              <CentreCircle />
            </div>
          </div>

          <div className="text-base md:text-left">
            <div className="flex items-center gap-3">
              <time dateTime="1989-12-29">
                {formatDate("1989-12-29", short)}
              </time>
              <motion.span
                aria-hidden
                className="h-px flex-1 origin-left bg-chalk/60"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.4, duration: 1.2 }}
              />
              <span className="sr-only">to</span>
              <time dateTime="2026-12-22">
                {formatDate("2026-12-22", short)}
              </time>
            </div>
            <p className="mx-auto my-3">
              A striker from Ondiek Estate, Kisumu. He passed away suddenly, one
              week before his 37th birthday.
            </p>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
              <a
                className={`${button.outline} justify-center px-3! leading-snug`}
                href="#journey"
              >
                Follow His Journey
              </a>
              <ArrangementsLink />
            </div>
          </div>
        </div>
      </MotionConfig>
    </header>
  );
}
