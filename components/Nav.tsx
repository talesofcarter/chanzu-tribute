"use client";
import { useRef } from "react";
import { X } from "lucide-react";
import { useActiveSection } from "@/hooks/useActiveSection";

const ids = [
  "top",
  "about",
  "journey",
  "legacy",
  "farewell",
  "contact",
] as const;
const links = [
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "legacy", label: "Legacy" },
  { id: "farewell", label: "Farewell dates" },
  { id: "contact", label: "Condolences" },
] as const;

function CentreSpot(): React.JSX.Element {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-6 fill-none stroke-current stroke-[1.5]"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <circle cx="12" cy="12" r="2.5" className="fill-current" />
    </svg>
  );
}

export default function Nav(): React.JSX.Element {
  const active = useActiveSection(ids);
  const dialog = useRef<HTMLDialogElement>(null);
  const current = links.find((l) => l.id === active)?.label;
  const close = () => dialog.current?.close();

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-20 h-[env(safe-area-inset-top,0px)] bg-lake" />
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] z-30 flex min-h-12 cursor-pointer items-center gap-2 rounded-full border border-chalk/40 bg-deep px-4 text-base font-semibold text-chalk shadow-lg"
      >
        <CentreSpot />
        Menu
        {current && (
          <span className="border-l border-chalk/40 pl-2 font-normal">
            {current}
          </span>
        )}
      </button>

      {/* A click on the dimmed page, outside the panel, closes it. */}
      <dialog
        ref={dialog}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label="Menu"
        className="m-0 ml-auto h-dvh max-h-none w-[min(22rem,85vw)] bg-lake text-chalk backdrop:bg-night/60 motion-safe:transition-transform motion-safe:duration-300 motion-safe:starting:open:translate-x-full"
      >
        <div className="flex h-full flex-col overflow-y-auto px-6 pt-[calc(1.25rem+env(safe-area-inset-top,0px))] pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))]">
          <div className="flex items-center justify-between border-b-4 border-chalk pb-3">
            <a
              href="#top"
              onClick={close}
              className="py-2 font-head text-2xl font-bold"
            >
              Achanza
            </a>
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-white/15"
            >
              <X aria-hidden />
            </button>
          </div>
          <nav aria-label="Main" className="mt-auto sm:mt-4">
            <ul>
              {links.map(({ id, label }) => (
                <li key={id} className="border-b border-chalk/25">
                  <a
                    href={`#${id}`}
                    onClick={close}
                    aria-current={active === id ? "location" : undefined}
                    className="flex min-h-16 items-center border-l-4 border-transparent pl-4 font-head text-2xl font-light hover:bg-white/10 aria-[current]:border-chalk aria-[current]:font-bold"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </dialog>
    </>
  );
}
