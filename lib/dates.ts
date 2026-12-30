import type { DayStatus, IsoDate } from "@/types";

export const kenyaToday = (): string =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Nairobi" }).format(
    new Date(),
  );

export const formatDate = (
  date: IsoDate,
  options: Intl.DateTimeFormatOptions,
): string =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...options }).format(
    new Date(date),
  );

export function dayStatus(date: IsoDate, today: string): DayStatus {
  const days = (Date.parse(date) - Date.parse(today)) / 86_400_000;
  if (days < 0) return "past";
  if (days === 0) return "today";
  return days === 1 ? "tomorrow" : "upcoming";
}
