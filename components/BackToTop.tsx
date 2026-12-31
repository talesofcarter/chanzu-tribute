"use client";

import { useSyncExternalStore } from "react";
import { ArrowUpToLine } from "lucide-react";

const subscribe = (notify: () => void): (() => void) => {
  window.addEventListener("scroll", notify, { passive: true });
  return () => window.removeEventListener("scroll", notify);
};
const pastHero = () => window.scrollY > window.innerHeight * 0.8;

export default function BackToTop(): React.JSX.Element | null {
  const show = useSyncExternalStore(subscribe, pastHero, () => false);
  if (!show) return null;
  return (
    <a
      href="#top"
      aria-label="Back to top"
      title="Back to top"
      className="fixed right-4 bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))] z-30 grid size-12 place-items-center rounded-full border border-chalk/40 bg-deep text-chalk shadow-lg hover:brightness-125"
    >
      <ArrowUpToLine size={20} aria-hidden />
    </a>
  );
}
