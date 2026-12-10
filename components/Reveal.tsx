"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string; delay?: number; y?: number; as?: "div" | "li" };

/** Fade-and-rise once on entry. Final layout is reserved from the start. */
export default function Reveal({ children, className, delay = 0, y = 22, as = "div" }: Props) {
  const reduce = useReducedMotion();
  const M = as === "li" ? motion.li : motion.div;
  if (reduce) return as === "li" ? <li className={className}>{children}</li> : <div className={className}>{children}</div>;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  );
}
