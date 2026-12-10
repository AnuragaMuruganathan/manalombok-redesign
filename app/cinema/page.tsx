import type { Metadata } from "next";
import Img from "@/components/Img";
import Reveal from "@/components/Reveal";
import Morph from "@/components/Morph";
import SplitHeading from "@/components/SplitHeading";
import { Arrow } from "@/components/Icons";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cinema",
  description: "Movie nights at Mana Lombok from 7.45 PM. Free for hotel guests; outside guests 50,000 IDR towards food and drink.",
};

export default function CinemaPage() {
  return (
    <>
      <section className="frame on-dark bg-ink text-cream" aria-label="Lombok Cinema">
        <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="wrap grid content-center gap-5">
            <SplitHeading text="Lombok Cinema" className="t-display" />
            <p className="t-lead max-w-[40ch] text-cream/85">Sink into a beanbag with food and drinks from our restaurant. Screenings start at 7.45 PM.</p>
            <ul className="mosaic overflow-hidden rounded-[var(--radius)] sm:grid-cols-2">
              <li className="bg-cream/10 p-4"><span className="t-h3 block">Free</span><span className="t-small text-cream/80">for hotel guests</span></li>
              <li className="bg-cream/5 p-4"><span className="t-h3 block">50,000 IDR</span><span className="t-small text-cream/80">for outside guests, used towards a food and drink voucher</span></li>
            </ul>
          </div>
          <div className="mosaic min-h-[440px] grid-cols-2 grid-rows-2 lg:min-h-0">
            <Morph className="col-span-2"><Img k="cinema-3" alt="Guests laughing during movie night" eager sizes="(min-width:1024px) 55vw, 100vw" /></Morph>
            <div className="tile"><Img k="cinema-1" alt="Guests watching a film" sizes="28vw" /></div>
            <div className="tile"><Img k="cinema-2" alt="A bowl served at movie night" sizes="28vw" /></div>
          </div>
        </div>
      </section>

      <section className="frame bg-sand" aria-labelledby="month-h">
        <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)]">
          <div className="wrap grid content-center gap-5">
            <Reveal><h2 id="month-h" className="t-h2">This month&apos;s movie nights</h2></Reveal>
            <Reveal delay={0.08}><p className="t-lead max-w-[46ch] text-ink/80">A new film line-up every month, on Monday and Thursday evenings. Just arrive, settle in and enjoy.</p></Reveal>
            <Reveal delay={0.12} className="flex flex-wrap gap-3">
              <a href={SITE.instagram} target="_blank" rel="noopener" className="btn btn-slate">Line-up on Instagram <Arrow /></a>
              <a href={SITE.whatsapp} target="_blank" rel="noopener" className="btn btn-line">Ask about tonight</a>
            </Reveal>
          </div>
          <div className="relative min-h-[420px] bg-slate lg:min-h-0">
            <Img k="movie-flyer" alt="December movie nights programme" sizes="(min-width:1024px) 30vw, 100vw" className="absolute inset-0 h-full w-full object-contain p-3" />
          </div>
        </div>
      </section>
    </>
  );
}
