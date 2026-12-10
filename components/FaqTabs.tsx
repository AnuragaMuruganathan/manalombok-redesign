"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FAQS } from "@/lib/content/faqs";
import { SITE } from "@/lib/site";
import Accordion from "./Accordion";
import Img from "./Img";
import SplitHeading from "./SplitHeading";
import { tabNav } from "@/lib/tabs";

export default function FaqTabs() {
  const [g, setG] = useState(0);
  const group = FAQS[g];
  return (
    <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,0.55fr)_minmax(0,1fr)_minmax(0,0.45fr)]">
      <div className="wrap grid content-center gap-5">
        <SplitHeading text="Questions, answered" className="t-h1" />
        <div role="tablist" aria-label="Topics" className="flex flex-wrap gap-2">
          {FAQS.map((x, n) => (
            <button key={x.id} role="tab" {...tabNav(n, g, FAQS.length, setG)} id={`faq-t${n}`} aria-selected={n === g} aria-controls="faq-p" className="tab" onClick={() => setG(n)}>{x.label}</button>
          ))}
        </div>
        <p className="t-small text-ink/75">Still wondering? <a className="link-draw text-sage-deep" href={`mailto:${SITE.email}`}>Email us</a> or <a className="link-draw text-sage-deep" href={SITE.whatsapp} target="_blank" rel="noopener">WhatsApp</a>.</p>
      </div>
      <div id="faq-p" role="tabpanel" aria-labelledby={`faq-t${g}`} className="wrap grid content-center">
        <h2 id="faq-h" className="sr-only">{group.label}</h2>
        <AnimatePresence mode="wait">
          <motion.div key={group.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <Accordion items={group.items} idPrefix={group.id} />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="tile hidden lg:block"><Img k="shala-wide" alt="The open-air shala at Mana" sizes="20vw" position="30% 50%" /></div>
    </div>
  );
}
