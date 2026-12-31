// Same rules as CondolenceDialog; the server is the one that counts.
const blocked = /https?:|www\.|\.(com|net|org|ke|ly|me)\b|(\d[\s().-]*){9,}/i;
const unsafe = /[\u0000-\u0009\u000B-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g;
const clean = (v: unknown) => (typeof v === "string" ? v.normalize("NFC").replace(unsafe, "").trim() : "");

export function parseCondolence(body: Record<string, unknown>):
  { error: string } | { name: string; message: string } {
  if (body.website) return { error: "Your message was not sent." }; // honeypot
  const name = clean(body.name).replace(/\s+/g, " ");
  const message = clean(body.message).replace(/\n{3,}/g, "\n\n");
  if (!name || name.length > 60 || message.length < 2 || message.length > 500) {
    return { error: "Enter your name and a message of up to 500 characters." };
  }
  if (blocked.test(`${name} ${message}`)) return { error: "Please remove links and phone numbers." };
  return { name, message };
}
