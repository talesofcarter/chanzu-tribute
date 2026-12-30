import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Scrolling plays the move: each pass carries the ball to the next chapter.
export interface JourneyControls {
  goTo: (chapter: number) => void;
  destroy: () => void;
}

export function createJourney(
  section: HTMLElement,
  onChapter: (chapter: number) => void,
): JourneyControls {
  gsap.registerPlugin(ScrollTrigger);
  const passes = [...section.querySelectorAll<SVGPathElement>(".passes path")];
  const ball = section.querySelector(".ball"),
    shadow = section.querySelector(".shadow");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  section.dataset.live = "";
  const draw = (progress: number) => {
    const t = progress * passes.length;
    const i = Math.min(Math.floor(t), passes.length - 1);
    const f = gsap.utils.clamp(0, 1, (t - i - 0.2) / 0.6);
    const p = passes[i].getPointAtLength(passes[i].getTotalLength() * f);
    const loft = calm.matches ? 0 : Math.sin(Math.PI * f);
    gsap.set(ball, {
      attr: { cx: p.x, cy: p.y - 28 * loft, r: 10 + 6 * loft },
    });
    gsap.set(shadow, { attr: { cx: p.x, cy: p.y + 9 } });
    passes.forEach((pass, n) => {
      const done = n < i ? 1 : n === i ? f : 0;
      Object.assign(pass.style, {
        strokeDasharray: "1",
        strokeDashoffset: String(1 - done),
        opacity: done ? "1" : "0",
      });
    });
    onChapter(f < 0.5 ? i : i + 1);
  };
  const trigger = ScrollTrigger.create({
    trigger: section,
    start: "top 56px",
    end: "bottom bottom",
    onUpdate: (s) => draw(s.progress),
    onRefresh: (s) => draw(s.progress),
  });
  draw(trigger.progress);
  return {
    goTo: (n: number) =>
      window.scrollTo({
        top:
          trigger.start + (n / passes.length) * (trigger.end - trigger.start),
      }),
    destroy: () => {
      trigger.kill();
      delete section.dataset.live;
    },
  };
}
