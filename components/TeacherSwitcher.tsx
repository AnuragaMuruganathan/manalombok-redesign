"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TEACHERS } from "@/lib/content/yoga";
import Img from "./Img";
import { tabNav } from "@/lib/tabs";

/** Portrait mosaic: each photo is a tab. Portraits stay close to their native size. */
export default function TeacherSwitcher() {
  const [i, setI] = useState(0);
  const t = TEACHERS[i];
  return (
    <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <div role="tablist" aria-label="Teachers" className="mosaic min-h-[520px] grid-cols-4 grid-rows-2 lg:min-h-0">
        {TEACHERS.map((x, n) => (
          <button
            key={x.name}
            role="tab" {...tabNav(n, i, TEACHERS.length, setI)}
            id={`tt-${n}`}
            aria-selected={n === i}
            aria-controls="tt-p"
            aria-label={x.name}
            onClick={() => setI(n)}
            onMouseEnter={() => setI(n)}
            className="tile group cursor-pointer"
          >
            <Img k={x.img} alt="" sizes="(min-width:1024px) 15vw, 25vw" position="50% 22%" />
            <span className={`absolute inset-0 transition-colors duration-500 ${n === i ? "bg-transparent" : "bg-ink/45 group-hover:bg-ink/15"}`} />
            <span className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-ink/80 to-transparent px-3 pt-8 pb-2.5 text-left text-[17px] text-cream">{x.name}</span>
            {n === i && <motion.span layoutId="teacher-ring" className="absolute inset-0 z-10 border-[3px] border-sage" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
          </button>
        ))}
      </div>
      <div className="wrap grid content-center gap-5">
        <h2 id="teachers-h" className="t-h2">Our teachers</h2>
        <p className="t-small max-w-[44ch] text-ink/75">All certified through Yoga Alliance, all with legal work permits.</p>
        <div id="tt-p" role="tabpanel" aria-labelledby={`tt-${i}`} className="rounded-[var(--radius)] lg:min-h-[240px] bg-sand p-[clamp(18px,2vw,30px)]">
          <AnimatePresence mode="wait">
            <motion.div key={t.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="grid gap-2">
              <h3 className="t-h2">{t.name}</h3>
              <p className="t-small text-sage-deep">{t.title}</p>
              <p className="t-lead max-w-[46ch] text-ink/85">{t.bio}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
