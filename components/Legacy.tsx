import { achievements, nicknames } from "@/data/site";
import Reveal from "./Reveal";

const rows = [
  ...achievements,
  {
    title: "Holymbao",
    text: "In his school years, his humble tin house in Ondiek was an open refuge where dozens of teammates and fellow students gathered, ate and became brothers.",
  },
];

export default function Legacy(): React.JSX.Element {
  const [first, ...others] = nicknames;

  return (
    <section
      className="bg-lake py-section text-chalk"
      id="legacy"
      aria-labelledby="legacy-title"
    >
      <header className="wrap border-t-4 border-b border-t-chalk border-b-chalk/50 py-5 text-center md:py-7">
        <Reveal>
          <h2
            id="legacy-title"
            className="mb-0 text-[clamp(1.5rem,5vw,2.5rem)] font-semibold tracking-tight md:mb-0"
          >
            What stays with us
          </h2>
        </Reveal>
      </header>

      <ul
        aria-label="His nicknames"
        className="wrap mt-8 grid grid-cols-2 text-center font-head md:mt-10 md:grid-cols-4"
      >
        <li className="col-span-full pb-5 text-[clamp(2.75rem,10vw,5rem)] leading-none font-bold tracking-tight md:pb-7">
          <Reveal>{first}</Reveal>
        </li>
        {others.map((name, i) => (
          <li
            key={name}
            className="border-t border-chalk/30 px-2 py-3 text-lg font-light md:text-xl odd:border-l md:nth-[n+3]:border-l"
          >
            <Reveal delay={150 + i * 120}>{name}</Reveal>
          </li>
        ))}
      </ul>

      <ul className="wrap mt-section">
        {rows.map(({ title, text }) => (
          <li key={title} className="border-t border-chalk/50 py-6 md:py-8">
            <Reveal className="grid gap-3 md:grid-cols-12 md:gap-8">
              <h3 className="mb-0 text-xl md:col-span-4 md:text-2xl">
                {title}
              </h3>
              <p className="text-lg leading-relaxed font-light text-pretty md:col-span-7 md:col-start-6 md:text-xl">
                {text}
              </p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
