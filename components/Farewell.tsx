import EventList from "./EventList";
import ShareButton from "./ShareButton";
import Reveal from "./Reveal";

export default function Farewell(): React.JSX.Element {
  return (
    <section
      className="bg-lake py-section text-chalk"
      id="farewell"
      aria-labelledby="farewell-title"
    >
      <div className="wrap text-center">
        <header className="border-t-4 border-b border-t-chalk border-b-chalk/50 py-5 md:py-7">
          <Reveal>
            <h2
              id="farewell-title"
              className="mb-0 text-[clamp(1.5rem,5vw,2.5rem)] font-semibold tracking-tight md:mb-0"
            >
              Farewell dates
            </h2>
          </Reveal>
        </header>
        <Reveal delay={100}>
          <p className="mx-auto mt-6 text-base font-light text-pretty md:text-lg">
            As shared by the Ondiek Estate Welfare Office and the organising
            committee.{" "}
          </p>
        </Reveal>
        <EventList />
        <ShareButton />
      </div>
    </section>
  );
}
