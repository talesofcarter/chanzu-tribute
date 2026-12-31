"use client";

import { MapPin } from "lucide-react";
import { events } from "@/data/site";
import { useKenyaToday } from "@/hooks/useKenyaToday";
import { dayStatus, formatDate } from "@/lib/dates";
import type { DayStatus } from "@/types";
import Reveal from "./Reveal";

const labels: Record<DayStatus, string> = {
  past: "This date has passed",
  today: "Today",
  tomorrow: "Tomorrow",
  upcoming: "",
};
const spots: Record<DayStatus, string> = {
  past: "border-chalk/40 bg-chalk/40",
  today: "border-chalk bg-chalk ring-4 ring-chalk/30",
  tomorrow: "border-chalk bg-lake ring-4 ring-chalk/30",
  upcoming: "border-chalk bg-lake",
};

export default function EventList(): React.JSX.Element {
  const today = useKenyaToday();
  return (
    <ol className="mt-8 mb-10 text-left md:mt-14 md:mb-12 md:grid md:grid-cols-3 md:text-center">
      {events.map(({ date, title, text, map }, i) => {
        const status: DayStatus = today ? dayStatus(date, today) : "upcoming";
        return (
          <li
            key={date}
            aria-current={status === "today" ? "date" : undefined}
            className="group relative pb-8 pl-6 last:pb-0 md:pt-10 md:pb-0 md:pl-0"
          >
            <Reveal
              variant="grow-y"
              delay={i * 200}
              className="absolute top-0 bottom-0 -left-px w-px origin-top bg-chalk/30 group-last:hidden md:hidden"
            />
            <Reveal
              variant="grow-x"
              delay={i * 200}
              className="absolute top-1.25 left-0 hidden h-px w-full bg-chalk/30 md:block md:group-first:left-1/2 md:group-first:w-1/2 md:group-last:w-1/2 origin-left"
            />
            <Reveal
              variant="pop"
              delay={i * 200}
              className={`absolute top-2 -left-1.5 size-2.75 rounded-full border md:top-0 md:left-1/2 md:-translate-x-1/2 ${spots[status]}`}
            />
            <Reveal
              delay={i * 200 + 100}
              className={`md:px-4 ${status === "past" ? "opacity-75" : ""}`}
            >
              <time
                dateTime={date}
                className="flex items-baseline gap-2 font-head md:block"
              >
                <span className="block text-4xl leading-none font-light md:text-5xl">
                  {formatDate(date, { day: "numeric" })}
                </span>{" "}
                <span className="mt-1 block text-base">
                  {formatDate(date, { weekday: "long" })},{" "}
                  {formatDate(date, { month: "long" })}
                </span>
              </time>
              <p className="mt-1 text-sm font-semibold md:mx-auto md:mt-2 md:min-h-5">
                {labels[status]}
              </p>
              <h3 className="mt-3 mb-2 text-xl md:text-2xl">{title}</h3>
              <p className="max-w-xs text-base md:mx-auto leading-relaxed text-pretty">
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
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
