import { useEffect, type RefObject } from "react";

// Only the starting state is listed, so each element ends on its own CSS.
const from = {
  up: { opacity: 0, translate: "0 2.5rem" },
  "grow-x": { scale: "0 1" },
  "grow-y": { scale: "1 0" },
  pop: { scale: "0" },
} satisfies Record<string, Keyframe>;

export type Variant = keyof typeof from;

export function useReveal(
  ref: RefObject<HTMLElement | null>,
  delay = 0,
  variant: Variant = "up",
): void {
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    const animation = el.animate([{ ...from[variant], offset: 0 }], {
      duration: 900,
      delay,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "backwards",
    });
    animation.pause();

    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        animation.play();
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
      animation.cancel();
    };
  }, [ref, delay, variant]);
}
