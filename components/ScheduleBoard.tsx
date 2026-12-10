"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TIMES, WEEK, SATURDAY_EXTRAS } from "@/lib/content/yoga";
import { tabNav } from "@/lib/tabs";

/** Full week board on desktop; day tabs on smaller screens. */
export default function ScheduleBoard() {
  const [d, setD] = useState(0);
  const cell = (s: [string, string] | null, k: string) =>
    s ? (
      <div key={k} className={`grid content-center rounded-[10px] px-2.5 py-1.5 text-center leading-tight transition-colors hover:bg-sage-deep hover:text-cream ${s[0] === "Special event" ? "bg-sage-deep text-cream" : "bg-sand"}`}>
        <span className="text-[15px]">{s[0]}</span>
        {s[1] && <span className="text-[14px] opacity-80">{s[1]}</span>}
      </div>
    ) : (
      <div key={k} className="rounded-[10px] bg-sand/50" aria-hidden="true" />
    );
  return (
    <div className="grid min-h-0 gap-3">
      {/* desktop board */}
      <div className="hidden min-h-0 grid-cols-[52px_repeat(6,minmax(0,1fr))] grid-rows-[auto_repeat(7,minmax(0,1fr))] gap-[var(--gap)] lg:grid">
        <span />
        {TIMES.map((t) => <span key={t} className="pb-1 text-center text-[16px] text-ink/75">{t}</span>)}
        {WEEK.map((row) => [
          <span key={row.day} className="grid content-center text-[17px]">{row.day}</span>,
          ...row.slots.map((s, n) => cell(s, row.day + n)),
        ])}
      </div>
      {/* mobile tabs */}
      <div className="grid gap-3 lg:hidden">
        <div role="tablist" aria-label="Day" className="flex flex-wrap gap-2">
          {WEEK.map((w, n) => <button key={w.day} role="tab" {...tabNav(n, d, WEEK.length, setD)} aria-selected={n === d} className="tab" onClick={() => setD(n)}>{w.day}</button>)}
        </div>
        <AnimatePresence mode="wait">
          <motion.ul key={d} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-[var(--gap)]">
            {WEEK[d].slots.map((s, n) => s && (
              <li key={n} className="grid grid-cols-[90px_1fr] gap-[var(--gap)] text-[17px]">
                <span className="rounded-l-[10px] bg-sage-deep px-3 py-2.5 text-cream">{TIMES[n]}</span>
                <span className="rounded-r-[10px] bg-sand px-3 py-2.5">{s[0]}{s[1] && <span className="opacity-80">, {s[1]}</span>}</span>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
      <div className="grid gap-[var(--gap)] sm:grid-cols-2">
        {SATURDAY_EXTRAS.map(([t, what, price]) => (
          <div key={what} className="flex items-center justify-between gap-3 rounded-[10px] bg-mist/50 px-4 py-2 text-[16px]">
            <span>Saturday {t}: {what}</span>
            <span className="rounded-full bg-cream px-3 py-0.5">{price}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
