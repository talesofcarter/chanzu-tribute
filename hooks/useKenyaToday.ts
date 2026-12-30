import { useSyncExternalStore } from "react";
import { kenyaToday } from "@/lib/dates";

const subscribe = (notify: () => void): (() => void) => {
  const timer = window.setInterval(notify, 60_000);
  return () => window.clearInterval(timer);
};

/** Null during server rendering, so a static build never freezes the date. */
export const useKenyaToday = (): string | null =>
  useSyncExternalStore(subscribe, kenyaToday, () => null);
