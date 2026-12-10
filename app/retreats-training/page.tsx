import type { Metadata } from "next";
import Link from "next/link";
import Img from "@/components/Img";
import Reveal from "@/components/Reveal";
import Morph from "@/components/Morph";
import SplitHeading from "@/components/SplitHeading";
import { Arrow, WhatsApp } from "@/components/Icons";
import { PROGRAMMES } from "@/lib/content/programmes";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Yoga retreats & teacher trainings",
  description: "200H and 50H Yoga Alliance teacher trainings, the Mana Mini Retreat and The Renewal Retreat in Kuta, Lombok.",
};

export default function RetreatsPage() {
  return (
    <>
      <section className="frame bg-cream" aria-label="Retreats and trainings">
        <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <div className="wrap grid content-center gap-5">
            <SplitHeading text="Yoga retreats and trainings" className="t-display max-w-[12ch]" />
            <p className="t-lead max-w-[42ch] text-ink/80">Immersive retreats and trainings led by internationally certified, experienced teachers.</p>
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/rys200.webp" alt="Yoga Alliance RYS 200" width={240} height={240} className="h-20 w-20" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/yacep.webp" alt="Yoga Alliance YACEP" width={200} height={200} className="h-20 w-20" />
            </div>
            <Link href="#programmes" className="btn btn-sage w-fit">See all programmes <Arrow /></Link>
          </div>
          <div className="mosaic min-h-[440px] grid-cols-3 lg:min-h-0">
            <Morph><Img k="t-steph" alt="Teacher at Mana" eager sizes="(min-width:1024px) 19vw, 33vw" position="50% 30%" /></Morph>
            <Morph><Img k="renewal-reach" alt="Morning practice in the garden" eager sizes="(min-width:1024px) 19vw, 33vw" /></Morph>
            <Morph><Img k="yin-class" alt="Yin yoga class" eager sizes="(min-width:1024px) 19vw, 33vw" /></Morph>
          </div>
        </div>
      </section>

      <section id="programmes" className="frame bg-ink" aria-label="All programmes">
        <div className="mosaic min-h-0 auto-rows-[340px] sm:grid-cols-2 lg:auto-rows-auto lg:grid-cols-3 lg:grid-rows-2">
          {PROGRAMMES.map((p, n) => (
            <Link key={p.slug} href={`/${p.slug}`} className={`tile shade group ${n === 0 ? "lg:row-span-2" : ""}`}>
              <Img k={p.card} alt={p.name} sizes={n === 0 ? "(min-width:1024px) 34vw, 100vw" : "(min-width:1024px) 33vw, 50vw"} />
              <span className="absolute inset-x-0 bottom-0 z-10 grid gap-2 p-[clamp(16px,1.8vw,28px)] text-cream">
                <span className="t-small text-cream/85">{p.duration}</span>
                <span className="t-h3">{p.short}</span>
                <span className="flex flex-wrap items-center justify-between gap-3">
                  <span className="t-small">{p.dates.join(" / ")}</span>
                  <span className="flex items-center gap-3">
                    <span className="t-small">{p.from}</span>
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-cream/60 transition-colors group-hover:bg-cream group-hover:text-ink"><Arrow /></span>
                  </span>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="frame on-dark bg-slate text-cream" aria-labelledby="ask-h">
        <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="tile hidden lg:block"><Img k="ytt-group" alt="Graduating teacher training group" sizes="26vw" /></div>
          <div className="wrap grid content-center justify-items-center gap-5 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/symbol-white-240.webp" srcSet="/brand/symbol-white-240.webp 240w, /brand/symbol-white-600.webp 600w" sizes="104px" alt="" width={600} height={686} className="h-auto w-16" />
            <Reveal><h2 id="ask-h" className="t-h2 max-w-[18ch]">Not sure which one is right for you?</h2></Reveal>
            <Reveal delay={0.1}><p className="t-lead max-w-[40ch] text-cream/85">Send us a message and we will help you choose your programme and your room.</p></Reveal>
            <Reveal delay={0.15} className="flex flex-wrap justify-center gap-3">
              <a href={SITE.whatsapp} target="_blank" rel="noopener" className="btn btn-light"><WhatsApp /> WhatsApp us</a>
              <a href={`mailto:${SITE.email}`} className="btn btn-line-light">Email us</a>
            </Reveal>
          </div>
          <div className="tile hidden lg:block"><Img k="journalling" alt="Journaling during a retreat" sizes="26vw" /></div>
        </div>
      </section>
    </>
  );
}
