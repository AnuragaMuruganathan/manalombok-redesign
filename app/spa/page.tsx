import type { Metadata } from "next";
import Img from "@/components/Img";
import Reveal from "@/components/Reveal";
import Morph from "@/components/Morph";
import SplitHeading from "@/components/SplitHeading";
import { Arrow, WhatsApp } from "@/components/Icons";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Spa",
  description: "Massages, facials and body treatments blending ancient Asian techniques with fresh, natural ingredients at Mana Lombok.",
};

const TREATMENTS = [
  ["Massages", "From a relaxing full body massage to deep tissue work."],
  ["Facials", "Fresh, natural ingredients and age-old beauty recipes."],
  ["Body treatments", "Scrubs and wraps with the curative benefits of nature."],
];

export default function SpaPage() {
  return (
    <>
      <section className="frame bg-sand" aria-label="Mana Spa">
        <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="wrap grid content-center gap-5">
            <SplitHeading text="Mana Retreat Lombok Spa" className="t-display max-w-[12ch]" />
            <p className="t-lead max-w-[44ch] text-ink/80">A unique treatment from the heart, blending ancient Asian techniques with age-old beauty recipes and fresh, natural ingredients.</p>
            <div className="flex flex-wrap gap-3">
              <a href="/docs/spa-menu.pdf" target="_blank" rel="noopener" className="btn btn-sage">Spa menu <Arrow /></a>
              <a href={SITE.whatsapp} target="_blank" rel="noopener" className="btn btn-line"><WhatsApp /> Book a treatment</a>
            </div>
          </div>
          <div className="mosaic min-h-[420px] grid-cols-2 grid-rows-2 lg:min-h-0">
            <Morph><Img k="spa-hands" alt="Massage treatment at Mana Spa" eager sizes="(min-width:1024px) 28vw, 50vw" /></Morph>
            <div className="tile"><Img k="cabana-bath" alt="Stone bathtub surrounded by plants" sizes="28vw" /></div>
            <div className="tile"><Img k="sound-bowls" alt="Sound bowls" sizes="28vw" /></div>
            <div className="tile"><Img k="breath-lying" alt="Resting in the open-air shala" sizes="28vw" /></div>
          </div>
        </div>
      </section>

      <section className="frame bg-cream" aria-labelledby="treat-h">
        <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="wrap grid content-center gap-5">
            <Reveal><h2 id="treat-h" className="t-h2">Treatments</h2></Reveal>
            <div className="mosaic overflow-hidden rounded-[var(--radius)] sm:grid-cols-3">
              {TREATMENTS.map(([t, d], n) => (
                <Reveal key={t} delay={n * 0.06} className={`grid content-start gap-2 p-5 ${n === 1 ? "bg-mist/50" : "bg-sand"}`}>
                  <h3 className="t-h3">{t}</h3>
                  <p className="t-small text-ink/80">{d}</p>
                </Reveal>
              ))}
            </div>
            <ul className="pebble-list t-small text-ink/80">
              <li>1 × 60-minute massage included for every 3-night stay.</li>
              <li>Please arrive 10 minutes before your treatment and tell us about any health concerns.</li>
            </ul>
          </div>
          <div className="tile min-h-[360px] lg:min-h-0"><Img k="breath-hands" alt="Calm moment of breath and touch" sizes="(min-width:1024px) 40vw, 100vw" position="50% 40%" /></div>
        </div>
      </section>
    </>
  );
}
