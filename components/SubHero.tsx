import Reveal from "./Reveal";

export default function SubHero(): React.JSX.Element {
  return (
    <section
      className="bg-murram py-section text-chalk"
      id="about"
      aria-labelledby="about-title"
    >
      <header className="wrap border-t-4 border-b border-t-chalk border-b-chalk/50 py-6 text-center md:py-10">
        <Reveal>
          <h2
            id="about-title"
            className="mb-0 text-[clamp(1.75rem,8vw,4.5rem)] font-semibold tracking-tight md:mb-0"
          >
            A true son of the soil
          </h2>
        </Reveal>
      </header>

      <div className="wrap mt-10 grid gap-8 md:mt-14 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <p className="font-head text-3xl leading-tight font-light text-pretty md:text-4xl">
            The Kisumu football fraternity and the Ondiek Estate community mourn
            Henry Absalom Chanzu.
          </p>
        </Reveal>
        <div className="space-y-5 leading-relaxed md:col-span-4 md:col-start-9">
          <Reveal delay={150}>
            <p>
              He grew up in Ondiek with a ball at his feet, and on the
              neighbourhood’s dusty pitches his gift set him apart early.
            </p>
          </Reveal>
          <Reveal delay={250}>
            <p>
              He played with effortless skill and plain joy. Teammates,
              classmates and neighbours knew him as a loyal friend who brought
              people together, a steady pillar of the Jo-Ondiek family.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
