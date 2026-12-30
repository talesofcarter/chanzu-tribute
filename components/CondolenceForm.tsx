"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import { button } from "./ui/button";

export default function CondolenceForm(): React.JSX.Element {
  const [message, setMessage] = useState("");
  return (
    <div className="my-6">
      <label className="mb-2 block font-semibold" htmlFor="msg">
        Your message
      </label>
      <textarea
        className="mb-4 block w-full max-w-xl bg-white p-4 text-night"
        id="msg"
        rows={4}
        placeholder="Your memory of Henry"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <a
        className={button.dark}
        href={`https://wa.me/?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Send size={18} aria-hidden />
        Choose a recipient on WhatsApp
      </a>
    </div>
  );
}
