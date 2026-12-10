"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const PEBBLE = "ellipse(34% 44% at 50% 52%)";
const OPEN = "ellipse(80% 80% at 50% 50%)";

/**
 * Image frame that opens from the egg/pebble shape of the Mana symbol into the full frame.
 * Re-plays when `playKey` changes (used by switchers).
 */
export default function Morph({ children, className = "", playKey, onView = true }: { children: ReactNode; className?: string; playKey?: string; onView?: boolean }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={`fill ${className}`}>{children}</div>;
  const t = { duration: 1.25, ease: [0.65, 0, 0.35, 1] as const };
  return onView && playKey === undefined ? (
    <motion.div className={`fill ${className}`} initial={{ clipPath: PEBBLE }} whileInView={{ clipPath: OPEN }} viewport={{ once: true, amount: 0.25 }} transition={t}>
      {children}
    </motion.div>
  ) : (
    <motion.div key={playKey} className={`fill ${className}`} initial={{ clipPath: PEBBLE }} animate={{ clipPath: OPEN }} transition={t}>
      {children}
    </motion.div>
  );
}
