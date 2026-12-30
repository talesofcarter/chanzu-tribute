"use client";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

export default function CardTilt({
  children,
}: Readonly<{ children: React.ReactNode }>): React.JSX.Element {
  const calm = useReducedMotion();
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const rotateY = useSpring(x),
    rotateX = useSpring(y);
  const tilt = (e: React.PointerEvent<HTMLElement>): void => {
    if (calm || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX - box.left) / box.width - 0.5) * 14);
    y.set((0.5 - (e.clientY - box.top) / box.height) * 14);
  };
  return (
    <motion.figure
      className="mx-auto w-full max-w-84 drop-shadow-2xl"
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={tilt}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.figure>
  );
}
