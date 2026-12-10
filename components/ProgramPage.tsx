import type { Programme } from "@/lib/content/programmes";
import { SITE } from "@/lib/site";
import Img from "./Img";
import Morph from "./Morph";
import Reveal from "./Reveal";
import Parallax from "./Parallax";
import SplitHeading from "./SplitHeading";
import PriceTabs from "./PriceTabs";
import DayTabs from "./DayTabs";
import QuoteRotator from "./QuoteRotator";
import { Arrow, WhatsApp } from "./Icons";

function Dates({ p, dark = false }: { p: Programme; dark?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2 text-[16px]">
      <span className={`rounded-full px-3 py-1.5 ${dark ? "bg-cream/15" : "bg-ink/8"}`}>{p.duration}</span>
      {p.dates.map((d) => (
        <span key={d} className={`rounded-full px-3 py-1.5 ${dark ? "bg-cream text-ink" : "bg-sage-deep text-cream"}`}>{d}</span>
      ))}
    </div>
  );
}

function Cta({ p, light = false }: { p: Programme; light?: boolean }) {
  const subject = encodeURIComponent(`${p.name} booking`);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a href={`mailto:${SITE.email}?subject=${subject}`} className={`btn ${light ? "btn-light" : "btn-sage"}`}>Book now <Arrow /></a>
      <a href={SITE.whatsapp} target="_blank" rel="noopener" className={`btn ${light ? "btn-line-light" : "btn-line"}`}><WhatsApp /> Ask a question</a>
    </div>
  );
}

function Hero({ p }: { p: Programme }) {
  const text = (dark: boolean) => (
    <div className="grid content-center gap-5">
      <SplitHeading text={p.name} className="t-h1 max-w-[18ch]" />
      <Dates p={p} dark={dark} />
      <p className={`t-lead max-w-[46ch] ${dark ? "text-cream/85" : "text-ink/80"}`}>{p.summary}</p>
      <p className="t-price">{p.from}</p>
      <Cta p={p} light={dark} />
    </div>
  );
  const { img, second, third, variant } = p.hero;

  if (variant === "full")
    return (
      <section className="frame min-h-[640px] text-cream lg:min-h-0" aria-label={p.name}>
        <Parallax className="absolute inset-0"><Img k={img} alt={p.name} eager sizes="100vw" /></Parallax>
        <div className="shade-full pointer-events-none absolute inset-0" />
        <div className="wrap relative z-10 grid content-end"><div className="max-w-[760px]">{text(true)}</div></div>
      </section>
    );

  if (variant === "arch")
    return (
      <section className="frame bg-sand" aria-label={p.name}>
        <div className="wrap grid min-h-0 items-stretch gap-[var(--gap)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,0.45fr)_minmax(0,1fr)]">
          <div className="fill min-h-[380px] overflow-hidden rounded-t-[999px] rounded-b-[var(--radius)] lg:min-h-0"><Img k={img} alt={p.name} eager sizes="(min-width:1024px) 34vw, 100vw" position="82% 50%" /></div>
          <div className="hidden min-h-0 grid-rows-[1fr_auto] gap-[var(--gap)] lg:grid">
            <div className="fill overflow-hidden rounded-[var(--radius)]"><Img k={second ?? img} alt="" sizes="18vw" /></div>
            <div className="grid place-items-center rounded-[var(--radius)] bg-cream p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/yacep.webp" alt="Yoga Alliance YACEP" width={200} height={200} className="h-24 w-24" />
            </div>
          </div>
          <div className="grid content-center lg:pl-10">{text(false)}</div>
        </div>
      </section>
    );

  if (variant === "stack")
    return (
      <section className="frame on-dark bg-slate text-cream" aria-label={p.name}>
        <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div className="wrap grid content-center">{text(true)}</div>
          <div className="mosaic min-h-[420px] grid-cols-2 grid-rows-2 lg:min-h-0">
            <Morph className="row-span-2"><Img k={img} alt={p.name} eager sizes="(min-width:1024px) 28vw, 50vw" /></Morph>
            <div className="tile"><Img k={second ?? img} alt="" sizes="25vw" /></div>
            <div className="tile"><Img k={third ?? img} alt="" sizes="25vw" /></div>
          </div>
        </div>
      </section>
    );

  if (variant === "frame")
    return (
      <section className="frame bg-mist/45" aria-label={p.name}>
        <div className="wrap grid min-h-0 items-stretch gap-[var(--gap)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.55fr)_minmax(0,0.45fr)]">
          <div className="grid content-center lg:pr-10">{text(false)}</div>
          <Morph className="min-h-[420px] rounded-[var(--radius)] lg:min-h-0"><Img k={img} alt={p.name} eager sizes="(min-width:1024px) 26vw, 100vw" position="50% 30%" /></Morph>
          <div className="hidden min-h-0 grid-rows-[1.3fr_1fr] gap-[var(--gap)] lg:grid">
            <div className="fill overflow-hidden rounded-[var(--radius)]"><Img k={second ?? img} alt="" sizes="20vw" /></div>
            <div className="fill overflow-hidden rounded-[var(--radius)]"><Img k={third ?? "journalling"} alt="" sizes="20vw" position="50% 40%" /></div>
          </div>
        </div>
      </section>
    );

  // split
  return (
    <section className="frame bg-cream" aria-label={p.name}>
      <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div className="wrap grid content-center">{text(false)}</div>
        <div className="mosaic min-h-[420px] grid-cols-[1.4fr_1fr] grid-rows-2 lg:min-h-0">
          <Morph className="row-span-2"><Img k={img} alt={p.name} eager sizes="(min-width:1024px) 32vw, 60vw" /></Morph>
          <div className="tile"><Img k={second ?? img} alt="" sizes="22vw" /></div>
          <div className="tile"><Img k={third ?? img} alt="" sizes="22vw" /></div>
        </div>
      </div>
    </section>
  );
}

export default function ProgramPage({ p }: { p: Programme }) {
  return (
    <>
      <Hero p={p} />

      {/* Why this programme */}
      <section className="frame bg-cream" aria-labelledby="why-h">
        <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <Morph className="min-h-[360px] lg:min-h-0"><Img k={p.pillarImg} alt="" sizes="(min-width:1024px) 40vw, 100vw" position="50% 35%" /></Morph>
          <div className="wrap grid content-center gap-6">
            <Reveal><h2 id="why-h" className="t-h2 max-w-[20ch]">{p.audience ? p.audience.title : p.slug.includes("retreat") ? "Why this retreat" : "Why train at Mana"}</h2></Reveal>
            {p.audience && (
              <Reveal><ul className="pebble-list t-lead">{p.audience.items.map((x) => <li key={x}>{x}</li>)}</ul></Reveal>
            )}
            <div className="mosaic overflow-hidden rounded-[var(--radius)] sm:grid-cols-2">
              {p.pillars.map((x, n) => (
                <Reveal key={x.title} delay={n * 0.06} className={`grid content-start gap-2 p-[clamp(16px,1.6vw,26px)] ${n === 0 || n === 3 ? "bg-sand" : "bg-mist/40"}`}>
                  <h3 className="t-h3">{x.title}</h3>
                  <p className="t-small text-ink/80">{x.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Includes + curriculum / days / quotes */}
      <section className="frame on-dark bg-slate text-cream" aria-labelledby="inc-h">
        <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,0.6fr)]">
          <Reveal className="wrap grid content-center gap-4">
            <h2 id="inc-h" className="t-h2">The investment includes</h2>
            <ul className="pebble-list t-lead text-cream/90">{p.includes.map((x) => <li key={x}>{x}</li>)}</ul>
          </Reveal>
          {p.curriculum ? (
            <Reveal delay={0.1} className="wrap grid content-center gap-4 bg-ink/35">
              <h2 className="t-h2">{p.curriculum.title}</h2>
              <ul className="pebble-list t-lead text-cream/90">{p.curriculum.items.map((x) => <li key={x}>{x}</li>)}</ul>
            </Reveal>
          ) : p.days ? (
            <Reveal delay={0.1} className="wrap grid content-center gap-4 bg-ink/35">
              <h2 className="t-h2">Daily schedule</h2>
              <DayTabs days={p.days} />
              <p className="t-small text-cream/75">Times may shift slightly; we stay as close to the plan as possible.</p>
            </Reveal>
          ) : p.quotes ? (
            <Reveal delay={0.1} className="wrap grid content-center gap-4 bg-ink/35">
              <h2 className="t-h2">What guests say</h2>
              <QuoteRotator quotes={p.quotes} className="min-h-[220px]" />
            </Reveal>
          ) : null}
          <div className="tile min-h-[320px] lg:min-h-0"><Img k={p.incImg ?? p.card} alt="" sizes="(min-width:1024px) 22vw, 100vw" /></div>
        </div>
      </section>

      {/* Pricing + day */}
      <section className="frame bg-cream" aria-labelledby="price-h">
        <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          <div className="grid min-h-0 grid-rows-[minmax(0,1fr)_clamp(130px,28vh,270px)] gap-[var(--gap)]">
            <div className="wrap grid content-center gap-5">
              <Reveal><h2 id="price-h" className="t-h2">Prices</h2></Reveal>
              <PriceTabs prices={p.prices} id={`pr-${p.slug}`} />
              <p className="t-small max-w-[70ch] text-ink/75">{p.priceNote}</p>
            </div>
            <div className="mosaic min-h-0 grid-cols-3">
              <div className="tile"><Img k="dorm-1" alt="Luxurious community dorm" sizes="20vw" /></div>
              <div className="tile"><Img k="garden-room-ext" alt="Garden room" sizes="20vw" /></div>
              <div className="tile"><Img k="cabana-ext" alt="Cabana" sizes="20vw" /></div>
            </div>
          </div>
          {p.schedule ? (
            <div className="wrap grid content-center gap-4 bg-sand">
              <h2 className="t-h3">{p.schedule.title}</h2>
              <ul className="grid gap-[var(--gap)]">
                {p.schedule.rows.map(([t, w]) => (
                  <li key={t} className="grid grid-cols-[128px_1fr] gap-[var(--gap)] text-[17px]">
                    <span className="rounded-l-[12px] bg-sage-deep px-3 py-2.5 text-cream">{t}</span>
                    <span className="rounded-r-[12px] bg-cream px-3 py-2.5">{w}</span>
                  </li>
                ))}
              </ul>
              {p.schedule.note && <p className="t-small text-ink/75">{p.schedule.note}</p>}
            </div>
          ) : (
            <div className="tile min-h-[320px] lg:min-h-0"><Img k={p.priceImg ?? p.pillarImg} alt="" sizes="(min-width:1024px) 38vw, 100vw" /></div>
          )}
        </div>
      </section>

      {/* Teachers + book (last section; fits with footer) */}
      <section className="frame bg-mist/45" aria-labelledby="lead-h">
        <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className={`mosaic min-h-[380px] lg:min-h-0 ${p.teachers.length > 1 ? "grid-cols-2" : ""}`}>
            {p.teachers.map((t) => (
              <div key={t.name} className="tile"><Img k={t.img} alt={t.name} sizes="(min-width:1024px) 25vw, 50vw" position="50% 25%" /></div>
            ))}
          </div>
          <div className="wrap grid content-center gap-5">
            <h2 id="lead-h" className="t-h2">{p.teachers.length > 1 ? "Your teachers" : "Your teacher"}</h2>
            <div className={`grid gap-5 ${p.teachers.length > 1 ? "xl:grid-cols-2" : ""}`}>
            {p.teachers.map((t) => (
              <Reveal key={t.name} className="grid content-start gap-1">
                <h3 className="t-h3">{t.name}</h3>
                <p className="t-small text-sage-deep">{t.title}</p>
                <p className="t-small max-w-[56ch] text-ink/80">{t.bio}</p>
              </Reveal>
            ))}
            </div>
            <Cta p={p} />
          </div>
        </div>
      </section>
    </>
  );
}
