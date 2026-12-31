import CondolenceWall from "./CondolenceWall";
import Reveal from "./Reveal";

export default function Condolences(): React.JSX.Element {
  return (
    <section
      className="bg-murram py-12 text-white md:py-16"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="wrap text-center">
        <header className="border-t-4 border-b border-t-chalk border-b-chalk/50 py-4">
          <Reveal>
            <h2
              id="contact-title"
              className="mb-0 text-[clamp(1.5rem,5vw,2.5rem)] font-semibold tracking-tight md:mb-0"
            >
              Condolences
            </h2>
          </Reveal>
        </header>
        <CondolenceWall />
        <p className="mx-auto mt-8 text-base">
          For arrangements, ask at the Ondiek Estate Welfare Office.
        </p>
      </div>
    </section>
  );
}
