import { chapters } from "@/data/site";
import Reveal from "./Reveal";

export default function Journey(): React.JSX.Element {
  return (
    <section
      className="bg-lake pt-section text-chalk"
      id="journey"
      aria-labelledby="journey-title"
    >
      <header className="wrap border-t-4 border-b border-t-chalk border-b-chalk/50 py-6 text-center md:py-10">
        <Reveal>
          <h2
            id="journey-title"
            className="mb-0 text-[clamp(1.625rem,8vw,4.5rem)] font-semibold tracking-tight md:mb-0"
          >
            From Kibuye to Zone 6
          </h2>
        </Reveal>
      </header>

      <ol className="mt-10 [--spine:3.5rem] [--stack:28rem] md:mt-14 md:[--spine:4.5rem] md:[--stack:32rem]">
        {chapters.map((c, n) => (
          <li
            key={c.pick}
            style={{ "--n": n } as React.CSSProperties}
            className={`border-t border-chalk/50 pb-10 [@media(min-height:36rem)]:sticky [@media(min-height:36rem)]:top-[calc(var(--spacing-nav)+env(safe-area-inset-top,0px)+var(--n)*var(--spine))] [@media(min-height:36rem)]:min-h-[calc(var(--stack)-var(--n)*var(--spine))] ${
              n === chapters.length - 1 ? "bg-murram" : "bg-lake"
            }`}
          >
            {/* The title stays still: it is the tab left showing in the stack. */}
            <h3 className="wrap mb-0 flex min-h-(--spine) items-center justify-center text-center text-[clamp(1.125rem,5vw,2.25rem)]">
              {c.title}
            </h3>
            <Reveal>
              <p className="wrap max-w-2xl pt-8 text-center font-head text-2xl leading-snug font-light text-pretty md:pt-16 md:text-4xl">
                {c.text}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
