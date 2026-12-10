"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROGRAMMES } from "@/lib/content/programmes";
import Img from "./Img";
import Morph from "./Morph";
import { Arrow } from "./Icons";
import { tabNav } from "@/lib/tabs";

export default function RetreatSwitcher() {
  const [i, setI] = useState(0);
  const p = PROGRAMMES[i];
  return (
    <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)]">
      <div className="flex min-h-0 flex-col gap-6 py-2 pr-0 lg:pr-8">
        <div className="grid gap-4">
          <h2 className="t-h2">Our retreats & trainings</h2>
          <p className="t-lead max-w-[34ch] text-cream/80">Daily yoga, spa, nourishing food and time to breathe, or a training that deepens your practice.</p>
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/rys200.webp" alt="Yoga Alliance Registered Yoga School 200" width={240} height={240} loading="lazy" className="h-16 w-16 rounded-full bg-cream p-1" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/yacep.webp" alt="Yoga Alliance Continuing Education Provider" width={200} height={200} loading="lazy" className="h-16 w-16 rounded-full bg-cream p-1" />
            <span className="t-small max-w-[22ch] text-cream/80">Yoga Alliance certified trainings</span>
          </div>
        </div>
        <div role="tablist" aria-label="Retreats and trainings" className="grid flex-1 grid-rows-5">
          {PROGRAMMES.map((x, n) => (
            <button
              key={x.slug}
              role="tab" {...tabNav(n, i, PROGRAMMES.length, setI)}
              id={`rt-${x.slug}`}
              aria-selected={n === i}
              aria-controls="rt-panel"
              onClick={() => setI(n)}
              onMouseEnter={() => setI(n)}
              className="group flex items-center justify-between gap-4 border-t border-cream/20 py-[clamp(10px,1.9vh,20px)] text-left transition-colors last:border-b aria-selected:text-cream text-cream/75 hover:text-cream"
            >
              <span className="text-[clamp(22px,2vw,32px)] leading-tight">{x.short}</span>
              <span className="shrink-0 text-[16px]">{x.duration}</span>
            </button>
          ))}
        </div>
      </div>
      <div id="rt-panel" role="tabpanel" aria-labelledby={`rt-${p.slug}`} className="relative grid min-h-[480px] overflow-hidden rounded-[var(--radius)] lg:min-h-0">
        <Morph playKey={p.slug} className="absolute inset-0 shade">
          <Img k={p.card} alt={p.name} sizes="(min-width:1024px) 55vw, 100vw" />
        </Morph>
        <AnimatePresence mode="wait">
          <motion.div
            key={p.slug}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mt-auto grid gap-3 self-end p-[clamp(20px,2.4vw,36px)] text-cream"
          >
            <p className="flex flex-wrap gap-2 text-[16px]">
              {p.dates.map((d) => (
                <span key={d} className="rounded-full bg-cream/15 px-3 py-1 backdrop-blur-sm">{d}</span>
              ))}
            </p>
            <p className="t-lead max-w-[46ch]">{p.summary}</p>
            <div className="flex flex-wrap items-center gap-4">
              <span className="t-price">{p.from}</span>
              <Link href={`/${p.slug}`} className="btn btn-light">More info<span className="sr-only"> about {p.name}</span> <Arrow /></Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
