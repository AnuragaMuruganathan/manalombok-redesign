import type { Metadata } from "next";
import Img from "@/components/Img";
import Reveal from "@/components/Reveal";
import Parallax from "@/components/Parallax";
import SplitHeading from "@/components/SplitHeading";
import { Arrow } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Restaurant",
  description: "Healthy vegetarian and vegan food, local produce cooked in coconut oil, espresso and healthy cakes at Mana Lombok.",
};

const FACTS = [
  ["Vegetarian & vegan", "Healthy meals and drinks for every guest."],
  ["Local produce", "Sourced locally and organic where possible."],
  ["Coconut oil only", "No palm oil, ever."],
  ["Coffee & cakes", "A full espresso menu and sweet healthy cakes."],
];

export default function RestaurantPage() {
  return (
    <>
      <section className="frame min-h-[640px] text-cream lg:min-h-0" aria-label="Restaurant">
        <Parallax className="absolute inset-0"><Img k="resto-bowl" alt="A nourishing bowl at the Mana restaurant" eager sizes="100vw" /></Parallax>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/40 to-transparent" />
        <div className="wrap relative z-10 grid content-center gap-5">
          <SplitHeading text="Restaurant" className="t-display" />
          <p className="t-lead max-w-[40ch] text-cream/90">Healthy vegetarian and vegan meals, fresh local produce, cooked with coconut oil only.</p>
          <a href="/docs/restaurant-menu.pdf" target="_blank" rel="noopener" className="btn btn-light w-fit">See the menu <Arrow /></a>
        </div>
      </section>

      <section className="frame bg-cream" aria-labelledby="food-h">
        <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="wrap grid content-center gap-4">
            <Reveal><h2 id="food-h" className="t-h2">Nourishing, every day</h2></Reveal>
            <div className="mosaic overflow-hidden rounded-[var(--radius)] grid-cols-2">
              {FACTS.map(([t, d], n) => (
                <Reveal key={t} delay={n * 0.05} className={`grid content-start gap-1 p-3.5 ${n === 1 || n === 2 ? "bg-mist/50" : "bg-sand"}`}>
                  <h3 className="text-[22px] leading-tight">{t}</h3>
                  <p className="t-small text-ink/80">{d}</p>
                </Reveal>
              ))}
            </div>
            <p className="t-small text-ink/75">Breakfast is included in every stay, served from 7 to 11 AM.</p>
          </div>
          <div className="mosaic min-h-[420px] grid-cols-2 grid-rows-2 lg:min-h-0">
            <div className="tile col-span-2"><Img k="breakfast" alt="Breakfast with fresh juice" sizes="50vw" /></div>
            <div className="tile"><Img k="food" alt="Vegetable curry on a banana leaf" sizes="25vw" /></div>
            <div className="tile"><Img k="cinema-2" alt="Green bowl in dappled light" sizes="25vw" /></div>
          </div>
        </div>
      </section>
    </>
  );
}
