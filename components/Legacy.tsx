import { Home } from "lucide-react";
import { achievements, nicknames } from "@/data/site";
import Reveal from "./Reveal";

export default function Legacy(): React.JSX.Element {
  return (
    <section className="wrap py-section" id="legacy">
      <h2>What stays with us</h2>
      <ul className="mb-12 flex flex-wrap gap-x-8 font-head text-4xl font-bold md:text-6xl">
        {nicknames.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
      {achievements.map(({ title, text }) => (
        <Reveal
          key={title}
          className="grid gap-2 border-t-2 border-lake py-6 md:grid-cols-[2fr_3fr]"
        >
          <h3>{title}</h3>
          <p>{text}</p>
        </Reveal>
      ))}
      <div className="mt-8 bg-lake p-6 text-chalk md:p-10">
        <h3 className="flex items-center gap-3">
          <Home aria-hidden />
          Holymbao
        </h3>
        <p>
          In his school years, his humble tin house in Ondiek was an open refuge
          where dozens of teammates and fellow students gathered, ate and became
          brothers.
        </p>
      </div>
    </section>
  );
}
