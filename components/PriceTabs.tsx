"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { PriceRoom } from "@/lib/content/programmes";
import { tabNav } from "@/lib/tabs";

export default function PriceTabs({ prices, id }: { prices: PriceRoom[]; id: string }) {
  const [i, setI] = useState(0);
  const r = prices[i];
  /* reserve only the height of this programme's largest table, so tab switches never jump */
  const maxRows = Math.max(...prices.map((p) => p.rows.length));
  return (
    <div className="grid gap-4">
      <div role="tablist" aria-label="Room type" className="flex flex-wrap gap-2">
        {prices.map((p, n) => (
          <button key={p.room} role="tab" {...tabNav(n, i, prices.length, setI)} id={`${id}-t${n}`} aria-selected={n === i} aria-controls={`${id}-p`} className="tab" onClick={() => setI(n)}>
            {p.room}
          </button>
        ))}
      </div>
      <div id={`${id}-p`} role="tabpanel" aria-labelledby={`${id}-t${i}`} className="relative" style={{ minHeight: `${74 + 44 + maxRows * 52}px` }}>
        <AnimatePresence mode="wait">
          <motion.div key={r.room} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
            <p className="t-small opacity-75">{r.note}</p>
            <div className="mt-3 grid gap-[var(--gap)] overflow-hidden rounded-[18px]">
              <div className="grid grid-cols-[1.1fr_1fr_1fr] gap-[var(--gap)] text-[16px]">
                <span className="bg-ink/5 px-4 py-2.5"> </span>
                <span className="bg-sage-deep px-4 py-2.5 text-cream">Early bird</span>
                <span className="bg-ink/10 px-4 py-2.5">Normal price</span>
              </div>
              {r.rows.map((row) => (
                <div key={row.label} className="grid grid-cols-[1.1fr_1fr_1fr] gap-[var(--gap)] text-[17px]">
                  <span className="bg-ink/5 px-4 py-3">{row.label}</span>
                  <span className="bg-sage/15 px-4 py-3">{row.early}</span>
                  <span className="bg-ink/5 px-4 py-3">{row.normal}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
