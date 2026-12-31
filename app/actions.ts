"use server";
import { headers } from "next/headers";
import { updateTag } from "next/cache";
import { addCondolence, listCondolences } from "@/lib/condolences";

export interface FormState {
  note: string;
  name: string;
  message: string;
}

// Links and phone numbers are refused, to keep out fake "send money" appeals.
const blocked = /https?:|www\.|\.(com|net|org|ke|ly|me)\b|(\d[\s().-]*){9,}/i;

export async function submitCondolence(
  _: FormState,
  form: FormData,
): Promise<FormState> {
  const name = String(form.get("name") ?? "").trim().replace(/\s+/g, " ");
  const message = String(form.get("message") ?? "").trim();
  const keep = (note: string): FormState => ({ note, name, message });
  const thanks = { note: "Thank you. Your message was received.", name: "", message: "" };

  if (form.get("website")) return thanks; // honeypot: only bots fill it
  if (!name || name.length > 60) return keep("Enter your name, up to 60 characters.");
  if (message.length < 2 || message.length > 500)
    return keep("Write a message of up to 500 characters.");
  if (blocked.test(`${name} ${message}`))
    return keep("Please remove links and phone numbers.");

  try {
    const ip = (await headers()).get("x-forwarded-for")?.split(",")[0] ?? "unknown";
    if ((await addCondolence(name, message, ip)) === "limited")
      return keep("Many messages came from this network. Try again in 10 minutes.");
  } catch (error) {
    console.error("condolence insert failed", error);
    return keep("Your message was not sent. Please try again.");
  }
  updateTag("condolences");
  return thanks;
}

export async function olderCondolences(before: number) {
  return Number.isInteger(before) && before > 0 ? listCondolences(before) : [];
}
