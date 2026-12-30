"use client";
import { useActiveSection } from "@/hooks/useActiveSection";

const ids = [
  "top",
  "about",
  "journey",
  "legacy",
  "farewell",
  "contact",
] as const;
const links = ["about", "journey", "legacy", "contact"] as const;

export default function Nav(): React.JSX.Element {
  const active = useActiveSection(ids);
  return (
    <>
      <div className="fixed inset-x-0 top-0 z-20 h-[env(safe-area-inset-top,0px)] bg-base" />
      <nav
        className="sticky top-[env(safe-area-inset-top,0px)] z-10 flex h-nav justify-around border-b-2 border-lake bg-base md:justify-end md:gap-8 md:px-8"
        aria-label="Main"
      >
        <a
          className="mr-auto hidden items-center font-head text-2xl font-bold md:flex"
          href="#top"
        >
          Achanza
        </a>
        {links.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
            className="flex items-center border-b-4 border-transparent px-1.5 text-base font-semibold capitalize aria-[current]:border-murram"
          >
            {id}
          </a>
        ))}
      </nav>
    </>
  );
}
