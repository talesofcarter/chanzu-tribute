import { events } from "@/data/site";
import { formatDate } from "@/lib/dates";

const links = ["about", "journey", "legacy", "contact"] as const;

export default function Footer(): React.JSX.Element {
  return (
    <footer className="bg-lake pt-16 pb-8 text-chalk">
      <div className="wrap grid gap-10 md:grid-cols-[2fr_1fr_1.3fr]">
        <div>
          <p className="mb-4 font-head text-5xl font-bold md:text-7xl">
            Rest well, Achanza.
          </p>
          Henry Absalom Chanzu
          <br />
          29 December 1989 – 22 December 2026
        </div>
        <div>
          <h2 className="mb-2 text-xl md:text-xl">This page</h2>
          {links.map((id) => (
            <a
              key={id}
              className="block py-2 capitalize underline"
              href={`#${id}`}
            >
              {id}
            </a>
          ))}
        </div>
        <div>
          <h2 className="mb-2 text-xl md:text-xl">Farewell</h2>
          {events.map((e) => (
            <a key={e.date} className="block py-2 underline" href="#farewell">
              {e.title}, {formatDate(e.date, { day: "numeric", month: "long" })}
            </a>
          ))}
        </div>
        <small className="border-t-2 border-chalk/30 pt-6 text-sm md:col-span-3">
          Remembered by the Jo-Ondiek and Kisumu Day High School communities.{" "}
          <a className="underline" href="#top">
            Back to top
          </a>
          <br />
          Website by{" "}
          <a
            className="underline"
            href="https://kelvinjuma.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Kelvin Juma
          </a>
        </small>
      </div>
    </footer>
  );
}
