import { achievements, nicknames } from "@/data/site";

export default function Legacy(): React.JSX.Element {
  const [first, ...others] = nicknames;

  return (
    <section
      className="pt-section bg-lake"
      id="legacy"
      aria-labelledby="legacy-title"
    >
      <header className="wrap border-t-4 border-b border-t-ink border-b-ink/50 py-5 text-center md:py-7">
        <h2
          id="legacy-title"
          className="mb-0 text-[clamp(1.5rem,5vw,2.5rem)] font-semibold tracking-tight md:mb-0"
        >
          What stays with us
        </h2>
      </header>

      <ul
        aria-label="His nicknames"
        className="wrap mt-8 grid grid-cols-2 text-center font-head md:mt-10 md:grid-cols-4"
      >
        <li className="col-span-full pb-5 text-[clamp(2.75rem,10vw,5rem)] leading-none font-bold tracking-tight md:pb-7">
          {first}
        </li>
        {others.map((name) => (
          <li
            key={name}
            className="border-t border-ink/30 px-2 py-3 text-lg font-light md:text-xl odd:border-l md:nth-[n+3]:border-l"
          >
            {name}
          </li>
        ))}
      </ul>

      <ul className="wrap mt-section">
        {achievements.map(({ title, text }) => (
          <li
            key={title}
            className="grid gap-3 border-t border-ink/50 py-6 md:grid-cols-12 md:gap-8 md:py-8"
          >
            <h3 className="mb-0 text-xl md:col-span-4 md:text-2xl">{title}</h3>
            <p className="text-lg leading-relaxed font-light text-pretty md:col-span-7 md:col-start-6 md:text-xl">
              {text}
            </p>
          </li>
        ))}
      </ul>

      {/* Holymbao: one quiet line leading in. */}
      <article
        className="wrap mt-section text-center"
        aria-labelledby="holymbao-title"
      >
        <div aria-hidden className="mx-auto mb-6 h-14 w-px bg-link" />
        <h3 id="holymbao-title" className="mb-3 text-2xl md:text-3xl">
          Holymbao
        </h3>
        <p className="mx-auto text-lg leading-relaxed font-light text-pretty md:text-xl">
          In his school years, his humble tin house in Ondiek was an open refuge
          where dozens of teammates and fellow students gathered, ate and became
          brothers.
        </p>
      </article>
    </section>
  );
}
