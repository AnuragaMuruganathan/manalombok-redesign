"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/** Auto-rotating quotes; pauses on hover/focus. No counters, arrows or play/pause buttons. */
export default function QuoteRotator({ quotes, className = "", interval = 7000 }: { quotes: { text: string; by: string }[]; className?: string; interval?: number }) {
  const [i, setI] = useState(0);
  const paused = useRef(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => { if (!paused.current && !document.hidden) setI((v) => (v + 1) % quotes.length); }, interval);
    return () => window.clearInterval(id);
  }, [quotes.length, interval]);
  const q = quotes[i];
  return (
    <figure
      className={`relative grid ${className}`}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
      aria-live="polite"
    >
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5 }}>
          <blockquote className="text-[clamp(22px,2vw,32px)] leading-[1.25]">“{q.text}”</blockquote>
          <figcaption className="mt-4 text-[17px] opacity-75">{q.by}</figcaption>
        </motion.div>
      </AnimatePresence>
    </figure>
  );
}
