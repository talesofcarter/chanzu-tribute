"use client";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const qualities = [
  "a loyal friend,",
  "a unifying voice",
  "and a steady pillar",
];
const heading =
  "font-head font-semibold leading-[0.95] tracking-tight text-[clamp(2.5rem,min(12vw,11svh),7rem)]";

// Each line has its own window, so it slides in from nowhere.
function Line({
  from,
  className = "",
  children,
}: Readonly<{
  from: "lift";
  className?: string;
  children: React.ReactNode;
}>): React.JSX.Element {
  return (
    <span className={`block overflow-hidden pb-[0.12em] ${className}`}>
      <span className={`${from} block`}>{children}</span>
    </span>
  );
}

export default function SubHero(): React.JSX.Element {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // The left pillar slides down, the right pillar rises. Scrolling away reverses it.
      gsap
        .timeline({
          defaults: { duration: 1.2, ease: "expo.out" },
          scrollTrigger: {
            trigger: root.current,
            start: "top 55%",
            end: "bottom 35%",
            toggleActions: "play reverse play reverse",
          },
        })
        .from(".title-left", { yPercent: -115 }, 0)
        .from(".title-right", { yPercent: 115 }, 0)
        .from(".left .body", { yPercent: -110, stagger: 0.12 }, 0.2)
        .from(".right .lift", { yPercent: 110, stagger: 0.12 }, 0.35);
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      id="about"
      aria-labelledby="about-title"
      className="overflow-hidden bg-murram text-chalk"
    >
      <h2 id="about-title" className="sr-only">
        A true son of the soil
      </h2>
      <div className="wrap grid min-h-svh grid-cols-2 gap-5 pt-[calc(2rem+env(safe-area-inset-top,0px))] pb-[calc(5rem+env(safe-area-inset-bottom,0px))] md:gap-24">
        <div className="left flex flex-col justify-between gap-4">
          <p aria-hidden="true" className={heading}>
            {["A true", "son"].map((word) => (
              <span key={word} className="block overflow-hidden pb-[0.12em]">
                <span className="title-left block">{word}</span>
              </span>
            ))}
          </p>
          <div className="text-[0.95rem] leading-relaxed md:text-xl">
            {[
              "The Kisumu football fraternity and the Ondiek Estate community mourn Henry Absalom Chanzu.",
              "He grew up in the heart of Ondiek with a ball at his feet, and his gift set him apart early on the dusty pitches of the neighbourhood.",
            ].map((text) => (
              <span key={text} className="mt-3 block overflow-hidden">
                <span className="body block">{text}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="right flex flex-col justify-between gap-4">
          <div className="text-[0.95rem] leading-relaxed md:text-xl">
            <Line from="lift">
              He played with effortless skill and plain joy.
            </Line>
            <Line from="lift" className="mt-2">
              To teammates, classmates and neighbours he was also
            </Line>
            <div className="my-2 font-head text-[clamp(1.5rem,min(7vw,5svh),3.25rem)] font-semibold leading-tight">
              {qualities.map((q) => (
                <Line key={q} from="lift">
                  {q}
                </Line>
              ))}
            </div>
            <Line from="lift">of the Jo-Ondiek family.</Line>
          </div>
          <p aria-hidden="true" className={heading}>
            {["of the", "soil"].map((word) => (
              <span key={word} className="block overflow-hidden pb-[0.12em]">
                <span className="title-right block">{word}</span>
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
