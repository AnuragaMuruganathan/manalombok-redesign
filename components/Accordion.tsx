"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Faq } from "@/lib/content/faqs";
import { Chevron } from "./Icons";

export default function Accordion({ items, idPrefix }: { items: Faq[]; idPrefix: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="grid gap-[var(--gap)]">
      {items.map((f, n) => {
        const isOpen = open === n;
        return (
          <li key={f.q} className="overflow-hidden rounded-[14px] bg-cream">
            <h3>
              <button
                id={`${idPrefix}-q${n}`}
                aria-expanded={isOpen}
                aria-controls={`${idPrefix}-a${n}`}
                onClick={() => setOpen(isOpen ? null : n)}
                className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-3 text-left text-[19px]"
              >
                {f.q}
                <Chevron className={`h-4 w-4 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${idPrefix}-a${n}`}
                  role="region"
                  aria-labelledby={`${idPrefix}-q${n}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="t-small px-5 pb-4 text-ink/80">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
