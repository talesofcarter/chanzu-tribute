"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";
import { events } from "@/data/site";
import { formatDate } from "@/lib/dates";
import { button } from "./ui/button";

const text = [
  "Henry Absalom Chanzu (1989–2026)",
  ...events.map(
    (e) =>
      `${e.title}: ${formatDate(e.date, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}. ${e.text}${e.map ? `\nMap: ${e.map}` : ""}`,
  ),
].join("\n");

export default function ShareButton(): React.JSX.Element {
  const [status, setStatus] = useState("");
  const share = async (): Promise<void> => {
    try {
      if (typeof navigator.share === "function")
        return await navigator.share({ text });
      await navigator.clipboard.writeText(text);
      setStatus("Dates copied. Paste them into a message.");
    } catch (error: unknown) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setStatus(
        "Sharing did not work here. Press and hold the dates to copy them.",
      );
    }
  };
  return (
    <>
      <button className={button.primary} type="button" onClick={share}>
        <Share2 size={18} aria-hidden />
        Share these dates
      </button>
      <p className="mx-auto mt-4 text-base" role="status">
        {status}
      </p>
    </>
  );
}
