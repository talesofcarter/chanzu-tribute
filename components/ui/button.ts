const base =
  "inline-flex min-h-12 cursor-pointer items-center gap-2 px-5 py-3 font-semibold motion-safe:transition";

export const button = {
  primary: `${base} bg-murram text-white hover:brightness-110`,
  dark: `${base} bg-deep text-white hover:brightness-125`,
  outline: `${base} border-2 border-current hover:bg-white/10`,
} as const;
