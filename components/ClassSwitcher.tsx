"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CLASSES } from "@/lib/content/yoga";
import { tabNav } from "@/lib/tabs";

export default function ClassSwitcher() {
  const [i, setI] = useState(2);
  const c = CLASSES[i];
  return (
    <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <div role="tablist" aria-label="Classes" className="mosaic grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
        {CLASSES.map((x, n) => (
          <button
            key={x.name}
            role="tab" {...tabNav(n, i, CLASSES.length, setI)}
            id={`cl-${n}`}
            aria-selected={n === i}
            aria-controls="cl-p"
            onClick={() => setI(n)}
            className="group grid min-h-[64px] content-end gap-1 rounded-[14px] bg-sand px-3.5 py-3 text-left text-[clamp(18px,1.45vw,22px)] leading-tight transition-colors hover:bg-mist aria-selected:bg-sage-deep aria-selected:text-cream"
          >
            <span>{x.name}</span>
            <span className="text-[14px] text-ink/75 group-aria-selected:text-cream">{x.group}</span>
          </button>
        ))}
      </div>
      <div id="cl-p" role="tabpanel" aria-labelledby={`cl-${i}`} className="grid content-center rounded-[var(--radius)] bg-slate p-[clamp(20px,2.4vw,40px)] text-cream">
        <AnimatePresence mode="wait">
          <motion.div key={c.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="grid gap-3">
            <h3 className="t-h2">{c.name}</h3>
            <p className="t-lead text-cream/85">{c.text}</p>
            <p className="t-small text-mist">{c.group}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
