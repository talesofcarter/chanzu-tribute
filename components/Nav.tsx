"use client";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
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
const places = [
  "self-start",
  "self-end",
  "self-start",
  "self-end",
  "self-center",
];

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
  const [open, setOpen] = useState(false);
  const calm = useReducedMotion();
  const current = links.find((l) => l.id === active)?.label;
  const close = () => dialog.current?.close();

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-20 h-[env(safe-area-inset-top,0px)] bg-lake" />
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
        className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] z-30 flex min-h-12 cursor-pointer items-center gap-2 rounded-full border border-chalk/40 bg-deep px-4 text-base font-semibold shadow-lg"
      >
        <CentreSpot />
        Menu
        {current && (
          <span className="border-l border-chalk/40 pl-2 font-normal">
            {current}
          </span>
        )}
      </button>

      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none flex-col bg-lake px-6 pt-[calc(1.5rem+env(safe-area-inset-top,0px))] pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] text-chalk open:flex"
      >
        <div className="flex items-center justify-between">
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
            className="min-h-12 cursor-pointer px-2 font-semibold underline"
          >
            Close
          </button>
        </div>
        {open && (
          <nav
            aria-label="Main"
            className="relative mx-auto my-4 flex w-full max-w-lg flex-1 flex-col"
          >
            {/* The five links are joined like a passing move. */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full fill-none stroke-chalk/40"
              aria-hidden="true"
            >
              <motion.path
                d="M15 10L85 30L15 50L85 70L50 90"
                strokeWidth="0.4"
                initial={{ pathLength: calm ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
              />
            </svg>
            {links.map(({ id, label }, n) => (
              <div
                key={id}
                className="relative flex flex-1 flex-col justify-center"
              >
                <motion.a
                  href={`#${id}`}
                  onClick={close}
                  aria-current={active === id ? "location" : undefined}
                  className={`${places[n]} bg-lake px-3 py-2 font-head text-3xl font-bold underline-offset-8 aria-[current]:underline sm:text-5xl`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: calm ? 0 : 0.1 + n * 0.14 }}
                >
                  {label}
                </motion.a>
              </div>
            ))}
          </nav>
        )}
      </dialog>
    </>
  );
}
