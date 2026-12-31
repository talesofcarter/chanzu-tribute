import EventList from "./EventList";
import ShareButton from "./ShareButton";

export default function Farewell(): React.JSX.Element {
  return (
    <section
      className="wrap py-section text-center bg-lake"
      id="farewell"
      aria-labelledby="farewell-title"
    >
      <header className="border-t-4 border-b border-t-ink border-b-ink/50 py-5 md:py-7">
        <h2
          id="farewell-title"
          className="mb-0 text-[clamp(1.5rem,5vw,2.5rem)] font-semibold tracking-tight"
        >
          Farewell dates
        </h2>
      </header>
      <p className="mx-auto mt-6 text-base font-light text-pretty md:text-lg">
        As shared by the Ondiek Estate Welfare Office and the organising
        committee.
      </p>
      <EventList />
      <ShareButton />
    </section>
  );
}
