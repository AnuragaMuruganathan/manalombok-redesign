"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ScheduleDay } from "@/lib/content/programmes";
import { tabNav } from "@/lib/tabs";

export default function DayTabs({ days }: { days: ScheduleDay[] }) {
  const [i, setI] = useState(0);
  const d = days[i];
  return (
    <div className="grid gap-4">
      <div role="tablist" aria-label="Retreat day" className="flex flex-wrap gap-2">
        {days.map((x, n) => (
          <button key={x.day} role="tab" {...tabNav(n, i, days.length, setI)} id={`day-t${n}`} aria-selected={n === i} aria-controls="day-p" className="tab" onClick={() => setI(n)}>{x.day}</button>
        ))}
      </div>
      <div id="day-p" role="tabpanel" aria-labelledby={`day-t${i}`} className="min-h-[250px]">
        <AnimatePresence mode="wait">
          <motion.ul key={d.day} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="grid gap-[var(--gap)]">
            {d.items.map(([t, what]) => (
              <li key={t + what} className="grid grid-cols-[120px_1fr] gap-[var(--gap)] text-[17px]">
                <span className="rounded-l-[12px] bg-cream/12 px-4 py-3">{t}</span>
                <span className="rounded-r-[12px] bg-cream/6 px-4 py-3">{what}</span>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}
