"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { events, player } from "@/data/site";
import { useKenyaToday } from "@/hooks/useKenyaToday";
import { dayStatus, formatDate } from "@/lib/dates";
import { button } from "./ui/button";
import "./hero.css";

const nicknames = ["Achanza.", "Jatugo.", "Master Ochang.", "Nding' Ndong'"];
const short = { day: "numeric", month: "short", year: "numeric" } as const;

/** Entrance delay in seconds. All of the Hero's timing is set with this. */
const at = (seconds: number) =>
  ({ "--delay": `${seconds}s` }) as React.CSSProperties;

function NameWord({
  children,
  delay,
}: Readonly<{ children: string; delay: number }>): React.JSX.Element {
  return (
    <span className="mb-[-0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom md:block">
      <span className="hero-in hero-mask block" style={at(delay)}>
        {children}
      </span>
    </span>
  );
}

/** The centre circle is his player card: each arc's length is one stat. */
function CentreCircle(): React.JSX.Element {
  return (
    <figure className="relative size-[100cqmin]">
      <div
        className="hero-in hero-zoom absolute inset-[16.5%] overflow-hidden rounded-full"
        style={at(0.4)}
      >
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
                className="hero-in hero-arc stroke-chalk stroke-7"
                style={at(0.8 + i * 0.12)}
              />
              <g
                textAnchor="middle"
                className="hero-in hero-fade fill-chalk stroke-lake stroke-8 [paint-order:stroke]"
                style={at(1 + i * 0.12)}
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

/**
 * As the reader leaves the Hero, its layers separate: the name rises, the
 * circle settles back. These target the column wrappers, never the elements
 * with an entrance animation, so the two cannot fight over one property.
 */
function useHeroScroll(root: React.RefObject<HTMLElement | null>): void {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        wide: "(min-width: 768px)",
      },
      (context) => {
        const { motion, wide } = context.conditions ?? {};
        if (!motion) return;
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            // Waits until the whole Hero has been seen, for short screens.
            start: "clamp(bottom bottom)",
            end: "bottom top",
            scrub: 0.5,
          },
        });
        timeline
          .to('[data-scroll="name"]', { y: wide ? -64 : -24 }, 0)
          .to(
            '[data-scroll="circle"]',
            { y: wide ? 64 : 0, scale: 0.9, opacity: 0.3 },
            0,
          );
        // The buttons never fade, and only drift where there is room.
        if (wide) timeline.to('[data-scroll="info"]', { y: -24 }, 0);
      },
    );
    return () => mm.revert();
  }, [root]);
}

export default function Hero(): React.JSX.Element {
  const root = useRef<HTMLElement>(null);
  useHeroScroll(root);

  return (
    <header
      ref={root}
      id="top"
      className="h-svh min-h-136 overflow-hidden bg-lake text-chalk md:min-h-88"
    >
      <div className="wrap flex h-full flex-col gap-3 pt-[calc(1.25rem+env(safe-area-inset-top,0px))] pb-[calc(5rem+env(safe-area-inset-bottom,0px))] text-center md:grid md:grid-cols-[1fr_1.3fr_1fr] md:grid-rows-[minmax(0,1fr)] md:items-center md:gap-8 md:pb-16">
        <div data-scroll="name" className="md:text-right">
          <h1 className="text-[clamp(2rem,min(10vw,7svh),3.25rem)] md:text-[clamp(2.25rem,min(6vw,12svh),4.5rem)]">
            <NameWord delay={0.2}>Henry</NameWord>{" "}
            <NameWord delay={0.32}>Absalom</NameWord>{" "}
            <span className="block">
              <NameWord delay={0.44}>Chanzu</NameWord>
            </span>
          </h1>
          <p className="mx-auto mt-2 flex flex-wrap justify-center gap-x-2 text-base md:mr-0 md:justify-end">
            {nicknames.map((n, i) => (
              <span
                key={n}
                className="hero-in hero-up"
                style={at(0.8 + i * 0.15)}
              >
                {n}
              </span>
            ))}
          </p>
        </div>

        <div
          data-scroll="circle"
          className="relative min-h-0 flex-1 self-stretch"
        >
          <div
            aria-hidden
            className="hero-in hero-line absolute top-1/2 -right-5 -left-5 h-px bg-chalk/30 md:inset-y-0 md:right-auto md:left-1/2 md:h-auto md:w-px"
            style={at(0)}
          />
          <div className="relative grid size-full place-items-center @container-size">
            <CentreCircle />
          </div>
        </div>

        <div data-scroll="info" className="text-base md:text-left">
          <div
            className="hero-in hero-up flex items-center gap-3"
            style={at(1)}
          >
            <time dateTime="1989-12-29">{formatDate("1989-12-29", short)}</time>
            <span
              aria-hidden
              className="hero-in hero-draw h-px flex-1 bg-chalk/60"
              style={at(1.2)}
            />
            <span className="sr-only">to</span>
            <time dateTime="2026-12-22">{formatDate("2026-12-22", short)}</time>
          </div>
          <p className="hero-in hero-up mx-auto my-3" style={at(1.15)}>
            A striker from Ondiek Estate, Kisumu. He passed away suddenly, one
            week before his 37th birthday.
          </p>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
            <div className="hero-in hero-up grid" style={at(1.3)}>
              <a
                className={`${button.outline} justify-center px-3! leading-snug`}
                href="#journey"
              >
                Follow His Journey
              </a>
            </div>
            <div className="hero-in hero-up grid" style={at(1.4)}>
              <ArrangementsLink />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
