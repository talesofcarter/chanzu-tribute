import EventList from "./EventList";
import ShareButton from "./ShareButton";

export default function Farewell(): React.JSX.Element {
  return (
    <section className="wrap py-section" id="farewell">
      <h2>Farewell dates</h2>
      <p>
        As shared by the Ondiek Estate Welfare Office and the organising
        committee.
      </p>
      <EventList />
      <ShareButton />
    </section>
  );
}
