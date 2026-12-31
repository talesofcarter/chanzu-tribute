"use client";

import { useRef } from "react";
import { useReveal, type Variant } from "@/hooks/useReveal";

export default function Reveal({
  children,
  className,
  delay = 0,
  variant = "up",
}: Readonly<{
  children?: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: Variant;
}>): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref, delay, variant);
  return (
    <div
      ref={ref}
      className={className}
      aria-hidden={children ? undefined : true}
    >
      {children}
    </div>
  );
}
