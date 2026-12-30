"use client";

import { MapPin } from "lucide-react";
import { events } from "@/data/site";
import { useKenyaToday } from "@/hooks/useKenyaToday";
import { dayStatus, formatDate } from "@/lib/dates";
import type { DayStatus } from "@/types";

const labels: Record<DayStatus, string> = {
  past: "This date has passed",
  today: "Today",
  tomorrow: "Tomorrow",
  upcoming: "",
};
const spots: Record<DayStatus, string> = {
  past: "border-ink/40 bg-ink/40",
  today: "border-link bg-link ring-4 ring-link/30",
  tomorrow: "border-link bg-base",
  upcoming: "border-ink bg-base",
};

export default function EventList(): React.JSX.Element {
  const today = useKenyaToday();
  return (
    <ol className="mt-4 mb-12 grid gap-y-10 md:mt-14 md:grid-cols-3">
      {events.map(({ date, title, text, map }) => {
        const status: DayStatus = today ? dayStatus(date, today) : "upcoming";
        const soon = status === "today" || status === "tomorrow";
        return (
          <li
            key={date}
            aria-current={status === "today" ? "date" : undefined}
            className="group relative pt-18 md:pt-10"
          >
            <span
              aria-hidden
              className="absolute top-2 left-1/2 h-10 w-px bg-ink/30 md:top-1.25 md:left-0 md:h-px md:w-full md:group-first:left-1/2 md:group-first:w-1/2 md:group-last:w-1/2"
            />
            <span
              aria-hidden
              className={`absolute top-12 left-1/2 size-2.75 -translate-x-1/2 rounded-full border md:top-0 ${spots[status]}`}
            />
            <div className={`px-4 ${status === "past" ? "opacity-75" : ""}`}>
              <time dateTime={date} className="block font-head">
                <span className="block text-5xl leading-none font-light">
                  {formatDate(date, { day: "numeric" })}
                </span>{" "}
                <span className="mt-1 block text-base">
                  {formatDate(date, { weekday: "long" })},{" "}
                  {formatDate(date, { month: "long" })}
                </span>
              </time>
              <p
                className={`mx-auto mt-2 min-h-5 text-sm font-semibold ${soon ? "text-link" : ""}`}
              >
                {labels[status]}
              </p>
              <h3 className="mt-3 mb-2 text-xl md:text-2xl">{title}</h3>
              <p className="mx-auto max-w-xs text-base leading-relaxed text-pretty">
                {text}
              </p>
              {map && (
                <a
                  className="inline-flex min-h-11 items-center gap-1 text-base underline underline-offset-4"
                  href={map}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin size={16} aria-hidden />
                  Search on Google Maps
                </a>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
