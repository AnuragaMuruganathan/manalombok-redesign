import type { Metadata } from "next";
import Img from "@/components/Img";
import Reveal from "@/components/Reveal";
import Morph from "@/components/Morph";
import SplitHeading from "@/components/SplitHeading";

export const metadata: Metadata = {
  title: "About us",
  description: "Inspired by 'adeng adeng' (slowly slowly), Mana Retreat Lombok is a place for a simple, slower-paced lifestyle with a reduced environmental impact.",
};

const ECO = [
  ["Clean recycled water", "Six Biosafe tanks filter all waste and grey water before it returns to the earth."],
  ["Sustainable food", "A vegetarian and vegan kitchen with local produce and coconut oil, never palm oil."],
  ["Waste reduction", "Free drinking water, reusable bottles, and bins sponsored for Keep Kuta Clean."],
  ["Green energy", "100 solar panels power Mana; the surplus goes back to the public grid."],
  ["Organic products", "Biodegradable TPE mats and locally made, natural soaps and repellents."],
  ["Community aware", "Built around existing trees; for every tree removed we planted two."],
];

const DO = [
  "Close doors and windows when the AC is on",
  "Take shorter showers and switch off lights",
  "Ask for linen and towels only when needed",
  "Refill your bottle with our free drinking water",
  "Say “tidak sedotan” (no straw) in restaurants",
];

export default function AboutPage() {
  return (
    <>
      <section className="frame bg-cream" aria-label="About Mana">
        <div className="grid min-h-0 grid-rows-[auto_minmax(0,1fr)]">
          <div className="wrap grid items-end gap-x-12 gap-y-4 lg:grid-cols-[auto_1fr]">
            <SplitHeading text="About us" className="t-display" />
            <p className="t-lead max-w-[62ch] text-ink/80">Inspired by the old Indonesian principle of <em>adeng adeng</em>, slowly slowly, Mana is a space for a simple and slower-paced life.</p>
          </div>
          <Morph className="min-h-[320px] lg:min-h-0"><Img k="about-aerial" alt="Aerial view of Mana's pool among the palms" eager sizes="100vw" /></Morph>
        </div>
      </section>

      <section className="frame on-dark bg-slate text-cream" aria-labelledby="phil-h">
        <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.6fr)_minmax(0,0.6fr)]">
          <div className="wrap grid content-center gap-5">
            <Reveal><h2 id="phil-h" className="t-h2">Mana&apos;s philosophy</h2></Reveal>
            <Reveal delay={0.08}><p className="t-lead text-cream/90">In Pacific mythology, <em>mana</em> is a spiritual energy and healing power that lives in places, objects and people.</p></Reveal>
            <Reveal delay={0.12}><p className="t-lead text-cream/80">We want Mana to be a place where you can be yourself, relax, connect, have fun and nurture body and soul, while we keep reducing our footprint on the island.</p></Reveal>
          </div>
          <div className="tile min-h-[320px] lg:min-h-0"><Img k="renewal-garden" alt="Practice in the garden" sizes="(min-width:1024px) 23vw, 100vw" position="45% 50%" /></div>
          <div className="mosaic hidden min-h-0 grid-rows-2 lg:grid">
            <div className="tile"><Img k="yoga-1" alt="Reading with a coffee" sizes="23vw" /></div>
            <div className="tile"><Img k="garden-huts" alt="Garden and thatched roofs" sizes="23vw" /></div>
          </div>
        </div>
      </section>

      <section className="frame bg-sand" aria-labelledby="eco-h">
        <div className="wrap grid min-h-0 grid-rows-[auto_minmax(0,1fr)] gap-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="eco-h" className="t-h2">Reduced environmental impact</h2>
            <p className="t-small max-w-[48ch] text-ink/75">A cleaner, greener future without sacrificing guest comfort.</p>
          </div>
          <ul className="mosaic min-h-0 overflow-hidden rounded-[var(--radius)] sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
            {ECO.map(([t, d], n) => (
              <Reveal as="li" key={t} delay={n * 0.05} className={`grid content-center gap-2 p-[clamp(18px,2vw,32px)] ${[0, 4].includes(n) ? "bg-sage-deep text-cream" : [2].includes(n) ? "bg-slate text-cream" : "bg-cream"}`}>
                <h3 className="t-h3">{t}</h3>
                <p className="t-small opacity-85">{d}</p>
              </Reveal>
            )).flatMap((el, n) => (n === 1 ? [el, <li key="img-a" className="tile hidden min-h-[200px] lg:block"><Img k="mat-detail" alt="Mana yoga mat and blocks in the shala" sizes="24vw" /></li>] : n === 3 ? [el, <li key="img-b" className="tile hidden min-h-[200px] lg:block"><Img k="bungalow-path" alt="Stone path through the tropical garden" sizes="24vw" /></li>] : [el]))}
          </ul>
        </div>
      </section>

      <section className="frame bg-cream" aria-labelledby="give-h">
        <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.7fr)]">
          <div className="wrap grid content-center gap-4 bg-mist/45">
            <h2 className="t-h2">Things you can do</h2>
            <ul className="pebble-list t-lead text-ink/85">{DO.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="wrap grid content-center gap-4">
            <h2 id="give-h" className="t-h2">Giving back</h2>
            <div className="grid gap-1">
              <h3 className="t-h3">South Lombok Community Association</h3>
              <p className="t-small text-ink/80">Mana sponsors the Keep Kuta Clean bin project and its monthly rubbish collections.</p>
            </div>
            <div className="grid gap-1">
              <h3 className="t-h3">Kuta Lombok Dogs</h3>
              <p className="t-small text-ink/80">Over 1,000 street dogs sterilised. You can always add a donation during your stay.</p>
            </div>
          </div>
          <div className="tile hidden lg:block"><Img k="garden-path" alt="Garden path at Mana" sizes="24vw" /></div>
        </div>
      </section>
    </>
  );
}
