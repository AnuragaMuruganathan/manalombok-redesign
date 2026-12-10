import Link from "next/link";
import Img from "@/components/Img";
import Morph from "@/components/Morph";
import Reveal from "@/components/Reveal";
import HeroSlideshow from "@/components/HeroSlideshow";
import SplitHeading from "@/components/SplitHeading";
import RetreatSwitcher from "@/components/RetreatSwitcher";
import QuoteRotator from "@/components/QuoteRotator";
import { Arrow, Stars } from "@/components/Icons";
import { SITE } from "@/lib/site";
import { ALL_INCLUSIVE, ROOMS } from "@/lib/content/stay";
import { REVIEWS } from "@/lib/content/reviews";
import type { ImageKey } from "@/lib/images";

const HERO = [
  { k: "shala-wide" as const, alt: "", pos: "50% 40%" },
  { k: "garden-path" as const, alt: "" },
  { k: "class-flow" as const, alt: "", pos: "50% 35%" },
  { k: "aerial-pool" as const, alt: "" },
  { k: "ytt-circle" as const, alt: "" },
];

const PLACES: { title: string; text: string; href: string; img: ImageKey; pos?: string }[] = [
  { title: "Yoga", text: "Up to 5 daily classes, events and workshops", href: "/yoga", img: "class-flow", pos: "50% 30%" },
  { title: "Spa", text: "Ancient Asian techniques with fresh, natural ingredients", href: "/spa", img: "spa-banner" },
  { title: "Restaurant", text: "Vegetarian & vegan, locally sourced, cooked in coconut oil", href: "/restaurant", img: "resto-bowl" },
  { title: "Cinema", text: "Movie nights from 7.45 PM, free for hotel guests", href: "/cinema", img: "cinema-1" },
];

const MOSAIC: ImageKey[] = ["yoga-21", "food", "yoga-23", "cabana-wake", "inhale-exhale", "pool-loungers"];

export default function Home() {
  const [cab, bun, gar, dorm, villa] = ROOMS;
  const roomTile = (r: (typeof ROOMS)[number], img: ImageKey, cls: string, sizes: string) => (
    <Link key={r.id} href={`/accommodation#${r.id}`} className={`tile shade group ${cls}`}>
      <Img k={img} alt={r.name} sizes={sizes} />
      <span className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 p-[clamp(14px,1.6vw,24px)] text-cream">
        <span>
          <span className="t-h3 block">{r.name}</span>
          <span className="t-small block text-cream/85">{r.price}</span>
        </span>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-cream/60 transition-colors group-hover:bg-cream group-hover:text-ink"><Arrow /></span>
      </span>
    </Link>
  );

  return (
    <>
      {/* Hero */}
      <section className="frame min-h-[640px] bg-ink text-cream lg:min-h-0" aria-label="Welcome to Mana">
        <HeroSlideshow slides={HERO} />
        <div className="shade-full pointer-events-none absolute inset-0" />
        <div className="relative z-10 grid place-items-center px-[var(--gutter)] py-16 text-center">
          <div className="grid justify-items-center gap-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/symbol-white-240.webp" srcSet="/brand/symbol-white-240.webp 240w, /brand/symbol-white-600.webp 600w" sizes="104px" alt="" width={600} height={686} className="spiral-reveal h-auto w-[clamp(72px,7vw,104px)]" />
            <SplitHeading text="Yoga retreats and teacher trainings with qualified teachers" className="t-display max-w-[17ch]" />
            <p className="t-lead max-w-[44ch] text-cream/90">A peaceful getaway in the heart of Kuta, Lombok.</p>
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              <Link href="/retreats-training" className="btn btn-light">Our retreats <Arrow /></Link>
              <a href={SITE.booking} target="_blank" rel="noopener" className="btn btn-line-light">Book your stay</a>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome + all-inclusive */}
      <section className="frame bg-cream" aria-labelledby="welcome-h">
        <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,0.7fr)]">
          <Morph className="min-h-[360px] lg:min-h-0">
            <Img k="garden-path" alt="Stepping-stone path through the tropical garden at Mana" sizes="(min-width:1024px) 40vw, 100vw" />
          </Morph>
          <div className="wrap grid content-center gap-5">
            <Reveal>
              <h2 id="welcome-h" className="t-h2">Book direct for the best price</h2>
              <p className="t-lead mt-3 text-ink/80">No prepayment required. Pay on arrival.</p>
            </Reveal>
            <Reveal delay={0.1} className="rounded-[var(--radius)] bg-sand p-[clamp(18px,1.8vw,28px)]">
              <h3 className="t-h3">All-inclusive rate, for each guest</h3>
              <ul className="pebble-list mt-3 t-small">
                {ALL_INCLUSIVE.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </Reveal>
            <Reveal delay={0.2} className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <a href={SITE.booking} target="_blank" rel="noopener" className="btn btn-sage">Check availability <Arrow /></a>
              <span className="grid gap-1">
                <Stars />
                <span className="t-small text-ink/75">Excellent, based on 556 Google reviews</span>
              </span>
            </Reveal>
          </div>
          <div className="hidden min-h-0 gap-[var(--gap)] lg:grid lg:grid-rows-2">
            <div className="tile"><Img k="pool-deck" alt="Pool deck with sun loungers" sizes="25vw" /></div>
            <div className="tile"><Img k="breakfast" alt="Breakfast served at Mana" sizes="25vw" /></div>
          </div>
        </div>
      </section>

      {/* Accommodation mosaic */}
      <section className="frame bg-sand" aria-labelledby="stay-h">
        <div className="grid min-h-0 grid-rows-[auto_minmax(0,1fr)]">
          <div className="flex flex-wrap items-end justify-between gap-4 px-[var(--gutter)] py-[var(--section-y)]">
            <Reveal>
              <h2 id="stay-h" className="t-h2">Accommodation</h2>
              <p className="t-lead mt-2 max-w-[48ch] text-ink/80">Unique stays surrounded by lush tropical gardens.</p>
            </Reveal>
            <Link href="/accommodation" className="btn btn-line">All rooms <Arrow /></Link>
          </div>
          <div className="mosaic min-h-0 auto-rows-[260px] grid-cols-1 sm:grid-cols-2 lg:auto-rows-auto lg:grid-cols-[1.35fr_1fr_1fr] lg:grid-rows-2">
            {roomTile(cab, "cabana-ext", "lg:row-span-1", "(min-width:1024px) 40vw, 100vw")}
            {roomTile(bun, "bungalow-ext", "", "(min-width:1024px) 30vw, 100vw")}
            {roomTile(gar, "garden-room-ext", "", "(min-width:1024px) 30vw, 100vw")}
            {roomTile(dorm, "dorm-1", "", "(min-width:1024px) 40vw, 100vw")}
            {roomTile(villa, "villa-ext", "lg:col-span-2", "(min-width:1024px) 60vw, 100vw")}
          </div>
        </div>
      </section>

      {/* Retreats & trainings */}
      <section className="frame on-dark bg-slate text-cream" aria-label="Retreats and trainings">
        <div className="wrap grid min-h-0">
          <RetreatSwitcher />
        </div>
      </section>

      {/* On property */}
      <section className="frame bg-ink" aria-label="At Mana">
        <div className="mosaic min-h-0 auto-rows-[300px] sm:grid-cols-2 lg:auto-rows-auto lg:grid-rows-2">
          {PLACES.map((p) => (
            <Link key={p.href} href={p.href} className="tile shade group">
              <Img k={p.img} alt={p.title} sizes="(min-width:640px) 50vw, 100vw" position={p.pos} />
              <span className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-[clamp(16px,2vw,32px)] text-cream">
                <span>
                  <span className="t-h2 block">{p.title}</span>
                  <span className="t-small mt-1 block max-w-[38ch] text-cream/85">{p.text}</span>
                </span>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-cream/60 transition-colors group-hover:bg-cream group-hover:text-ink"><Arrow /></span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="frame bg-mist/45" aria-labelledby="reviews-h">
        <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div className="wrap grid content-center gap-6">
            <div className="flex flex-wrap items-center gap-4">
              <h2 id="reviews-h" className="t-h2">Excellent</h2>
              <span className="grid gap-1">
                <Stars />
                <span className="t-small text-ink/75">556 reviews on Google</span>
              </span>
            </div>
            <QuoteRotator quotes={REVIEWS} className="min-h-[190px] max-w-[40ch]" />
            <div className="flex flex-wrap gap-3">
              <a href={SITE.booking} target="_blank" rel="noopener" className="btn btn-slate">Book your stay <Arrow /></a>
              <a href={SITE.instagram} target="_blank" rel="noopener" className="btn btn-line">Follow on Instagram</a>
            </div>
          </div>
          <div className="mosaic hidden min-h-0 grid-cols-3 grid-rows-2 lg:grid">
            {MOSAIC.map((k) => (
              <div key={k} className="tile"><Img k={k} alt="" sizes="18vw" /></div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
