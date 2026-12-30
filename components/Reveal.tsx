"use client";
import { motion, MotionConfig } from "framer-motion";

export default function Reveal({
  children,
  className,
}: Readonly<{
  children: React.ReactNode;
  className?: string;
}>): React.JSX.Element {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ x: -24 }}
        whileInView={{ x: 0 }}
        viewport={{ once: true }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
