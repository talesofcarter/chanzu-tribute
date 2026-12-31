"use client";

import { useEffect, useRef } from "react";

export default function Reveal({
  children,
  className,
  delay = 0,
}: Readonly<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}>): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    const slide = el.animate(
      [
        { opacity: 0, translate: "0 2.5rem" },
        { opacity: 1, translate: "0 0" },
      ],
      {
        duration: 900,
        delay,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "backwards",
      },
    );
    slide.pause();

    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        slide.play();
        watcher.disconnect();
      },
      // A block taller than the screen can never be 60% visible, so ask less.
      {
        threshold: Math.min(0.6, (window.innerHeight * 0.6) / el.offsetHeight),
      },
    );
    watcher.observe(el);

    return () => {
      watcher.disconnect();
      slide.cancel();
    };
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
