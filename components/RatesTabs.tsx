"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RATES } from "@/lib/content/yoga";
import { tabNav } from "@/lib/tabs";

export default function RatesTabs() {
  const [i, setI] = useState(0);
  const r = RATES[i];
  return (
    <div className="grid gap-4">
      <div role="tablist" aria-label="Rates" className="flex flex-wrap gap-2">
        {RATES.map((x, n) => (
          <button key={x.id} role="tab" {...tabNav(n, i, RATES.length, setI)} id={`rate-t${n}`} aria-selected={n === i} aria-controls="rate-p" className="tab" onClick={() => setI(n)}>{x.label}</button>
        ))}
      </div>
      <div id="rate-p" role="tabpanel" aria-labelledby={`rate-t${i}`} className="min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div key={r.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="grid gap-4">
            <ul className="grid gap-[var(--gap)]">
              {r.rows.map(([a, b]) => (
                <li key={a} className="grid grid-cols-[1fr_auto] gap-[var(--gap)] text-[18px]">
                  <span className="rounded-l-[12px] bg-cream/10 px-4 py-3">{a}</span>
                  <span className="min-w-[150px] rounded-r-[12px] bg-cream px-4 py-3 text-right text-ink">{b}</span>
                </li>
              ))}
            </ul>
            <ul className="pebble-list t-small text-cream/80">{r.notes.map((n) => <li key={n}>{n}</li>)}</ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
