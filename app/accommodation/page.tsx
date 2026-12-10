import type { Metadata } from "next";
import Img from "@/components/Img";
import Morph from "@/components/Morph";
import Reveal from "@/components/Reveal";
import Parallax from "@/components/Parallax";
import SplitHeading from "@/components/SplitHeading";
import { Arrow } from "@/components/Icons";
import { ALL_INCLUSIVE, ROOMS, type Room } from "@/lib/content/stay";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Accommodation",
  description: "Cabanas, bungalows, garden rooms, a luxurious dorm and a private villa in tropical gardens in Kuta, Lombok.",
};

const TONES = ["bg-cream", "bg-sand", "bg-cream", "bg-mist/45", "on-dark bg-slate text-cream"];

function RoomSection({ r, n }: { r: Room; n: number }) {
  const flip = n % 2 === 1;
  const dark = n === 4;
  const [a, b, c, d] = r.imgs;
  return (
    <section id={r.id} className={`frame ${TONES[n]}`} aria-labelledby={`${r.id}-h`}>
      <div className={`grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div className={`mosaic min-h-[420px] lg:min-h-0 ${flip ? "grid-cols-2 grid-rows-2" : "grid-cols-3 grid-rows-[1.5fr_1fr]"}`}>
          <Morph className={flip ? "" : "col-span-3"}><Img k={a} alt={`${r.name} at Mana`} sizes="(min-width:1024px) 56vw, 100vw" /></Morph>
          <div className="tile"><Img k={b} alt="" sizes="19vw" /></div>
          <div className="tile"><Img k={c} alt="" sizes="19vw" /></div>
          <div className="tile"><Img k={d} alt="" sizes="19vw" /></div>
        </div>
        <div className="wrap grid content-center gap-4">
          <Reveal>
            <h2 id={`${r.id}-h`} className="t-h2">{r.name}</h2>
            <p className={`t-price mt-2 ${dark ? "text-mist" : "text-sage-deep"}`}>{r.price}</p>
            <p className={`t-small ${dark ? "text-cream/75" : "text-ink/75"}`}>Starting from {r.priceIdr}</p>
          </Reveal>
          <Reveal delay={0.08}><p className={`t-lead ${dark ? "text-cream/90" : "text-ink/85"}`}>{r.text}</p></Reveal>
          <Reveal delay={0.12}><ul className="pebble-list t-small grid gap-x-6 sm:grid-cols-2">{r.specs.map((s) => <li key={s}>{s}</li>)}</ul></Reveal>
          <Reveal delay={0.16} className="flex flex-wrap gap-3">
            <a href={SITE.booking} target="_blank" rel="noopener" className={`btn ${dark ? "btn-light" : "btn-sage"}`}>Book {r.name.toLowerCase().includes("villa") ? "the villa" : "now"} <Arrow /></a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function AccommodationPage() {
  return (
    <>
      <section className="frame min-h-[700px] lg:min-h-0" aria-label="Accommodation">
        <Parallax className="absolute inset-0"><Img k="aerial-pool" alt="Aerial view of the pool and gardens at Mana" eager sizes="100vw" /></Parallax>
        <div className="wrap relative z-10 grid content-center">
          <div className="grid max-w-[560px] gap-4 rounded-[var(--radius)] bg-cream/95 p-[clamp(22px,2.6vw,40px)] backdrop-blur-md">
            <SplitHeading text="Accommodation" className="t-h1" />
            <p className="t-lead text-ink/80">Unique stays surrounded by lush tropical gardens, all with the all-inclusive rate.</p>
            <ul className="pebble-list t-small">{ALL_INCLUSIVE.map((x) => <li key={x}>{x}</li>)}</ul>
            <div className="flex flex-wrap gap-2">
              {ROOMS.map((r) => <a key={r.id} href={`#${r.id}`} className="tab inline-flex items-center">{r.name}</a>)}
            </div>
            <a href={SITE.booking} target="_blank" rel="noopener" className="btn btn-sage w-fit">Book now <Arrow /></a>
          </div>
        </div>
      </section>

      {ROOMS.map((r, n) => <RoomSection key={r.id} r={r} n={n} />)}

      <section className="frame bg-sand" aria-labelledby="layout-h">
        <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,0.8fr)]">
          <div className="relative min-h-[420px] bg-mist/60 lg:min-h-0">
            <Img k="layout-map" alt="Site plan of Mana Lombok" sizes="(min-width:1024px) 34vw, 100vw" className="absolute inset-0 h-full w-full object-contain p-3" />
          </div>
          <div className="wrap grid content-center gap-4">
            <h2 id="layout-h" className="t-h2">Mana layout</h2>
            <p className="t-lead text-ink/80">Rooms, shala, spa, pool and restaurant, all a few steps apart in one tropical garden.</p>
            <p className="t-small text-ink/75">Our official prices are in IDR; EUR is for reference only.</p>
            <div className="flex flex-wrap gap-3">
              <a href={SITE.booking} target="_blank" rel="noopener" className="btn btn-slate">Check availability <Arrow /></a>
              <a href={SITE.whatsapp} target="_blank" rel="noopener" className="btn btn-line">Long-stay enquiry</a>
            </div>
          </div>
          <div className="mosaic hidden min-h-0 grid-rows-2 lg:grid">
            <div className="tile"><Img k="pool-umbrellas" alt="Pool with umbrellas" sizes="28vw" /></div>
            <div className="tile"><Img k="garden-huts" alt="Thatched huts in the garden" sizes="28vw" /></div>
          </div>
        </div>
      </section>
    </>
  );
}
