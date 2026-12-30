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
const styles: Record<DayStatus, string> = {
  past: "opacity-75",
  today: "bg-murram px-5 text-white md:-mx-5",
  tomorrow: "",
  upcoming: "",
};

export default function EventList(): React.JSX.Element {
  const today = useKenyaToday();
  return (
    <ul className="my-10">
      {events.map(({ date, title, text, map }) => {
        const status: DayStatus = today ? dayStatus(date, today) : "upcoming";
        return (
          <li
            key={date}
            className={`grid gap-3 border-t-2 border-lake py-8 md:grid-cols-[2fr_3fr] ${styles[status]}`}
          >
            <time dateTime={date} className="flex items-baseline gap-3">
              <b className="text-8xl leading-none font-light">
                {formatDate(date, { day: "numeric" })}
              </b>
              {formatDate(date, { weekday: "long" })},{" "}
              {formatDate(date, { month: "long" })}
            </time>
            <div>
              {labels[status] && <p className="font-bold">{labels[status]}</p>}
              <h3>{title}</h3>
              <p>{text}</p>
              {map && (
                <a
                  className={`inline-flex min-h-11 items-center gap-1 underline ${status === "today" ? "" : "text-link"}`}
                  href={map}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin size={18} aria-hidden />
                  Search on Google Maps
                </a>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
