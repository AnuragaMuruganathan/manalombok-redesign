import type { Metadata } from "next";
import Link from "next/link";
import Img from "@/components/Img";
import Reveal from "@/components/Reveal";
import Parallax from "@/components/Parallax";
import SplitHeading from "@/components/SplitHeading";
import ScheduleBoard from "@/components/ScheduleBoard";
import RatesTabs from "@/components/RatesTabs";
import TeacherSwitcher from "@/components/TeacherSwitcher";
import ClassSwitcher from "@/components/ClassSwitcher";
import { Arrow, WhatsApp } from "@/components/Icons";
import { QUICK_FACTS } from "@/lib/content/yoga";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Yoga in Kuta, Lombok",
  description: "Up to 5 daily yoga and Pilates classes, special events, workshops and certified teachers at Mana Lombok.",
};

export default function YogaPage() {
  return (
    <>
      <section className="frame min-h-[680px] text-cream lg:min-h-0" aria-label="Yoga at Mana">
        <Parallax className="absolute inset-0"><Img k="class-teacher" alt="A yoga class in the open-air shala at Mana" eager sizes="100vw" position="50% 35%" /></Parallax>
        <div className="shade-full pointer-events-none absolute inset-0" />
        <div className="relative z-10 grid grid-rows-[1fr_auto]">
          <div className="wrap grid content-center gap-5">
            <SplitHeading text="Yoga at Mana Lombok" className="t-display max-w-[12ch]" />
            <p className="t-lead max-w-[46ch] text-cream/90">Up to 5 daily classes, special events, workshops, retreats and teacher training.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="#schedule" className="btn btn-light">Weekly schedule <Arrow /></Link>
              <Link href="/retreats-training" className="btn btn-line-light">Retreats & training</Link>
            </div>
          </div>
          <ul className="mosaic grid-cols-2 lg:grid-cols-4">
            {QUICK_FACTS.map(([a, b]) => (
              <li key={a} className="bg-ink/45 px-[var(--gutter)] py-4 backdrop-blur-md">
                <span className="t-h3 block">{a}</span>
                <span className="t-small text-cream/80">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="schedule" className="frame bg-cream" aria-labelledby="schedule-h">
        <div className="wrap grid min-h-0 grid-rows-[auto_minmax(0,1fr)] gap-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="schedule-h" className="t-h2">Weekly schedule</h2>
            <p className="t-small max-w-[60ch] text-ink/75">Open to all levels. No reservation needed: arrive and register 15 minutes before class.</p>
          </div>
          <ScheduleBoard />
        </div>
      </section>

      <section id="events" className="frame bg-sand" aria-labelledby="events-h">
        <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)_minmax(0,0.9fr)]">
          <div className="wrap grid content-center gap-5">
            <Reveal><h2 id="events-h" className="t-h2">Special yoga & Pilates events</h2></Reveal>
            <Reveal delay={0.1}><p className="t-lead text-ink/80">Curated workshops, guest sessions and special gatherings beyond the regular schedule. Booking in advance is kindly requested.</p></Reveal>
            <Reveal delay={0.15} className="flex flex-wrap gap-3">
              <a href={SITE.whatsapp} target="_blank" rel="noopener" className="btn btn-sage"><WhatsApp /> Reserve a spot</a>
              <Link href="/cinema" className="btn btn-line">Movie nights</Link>
            </Reveal>
          </div>
          <div className="relative grid min-h-[480px] place-items-center bg-ink p-4 lg:min-h-0">
            <div className="fill h-full w-full"><Img k="event-flyer" alt="This month's special events at Mana" sizes="(min-width:1024px) 26vw, 100vw" className="absolute inset-0 h-full w-full object-contain" /></div>
          </div>
          <div className="mosaic hidden min-h-0 grid-rows-2 lg:grid">
            <div className="tile"><Img k="sound-bowls" alt="Sound bowls during a sound healing session" sizes="30vw" /></div>
            <div className="tile"><Img k="yoga-25" alt="A workshop in the shala" sizes="30vw" /></div>
          </div>
        </div>
      </section>

      <section id="rates" className="frame on-dark bg-slate text-cream" aria-labelledby="rates-h">
        <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="wrap grid content-center gap-5">
            <h2 id="rates-h" className="t-h2">Rates</h2>
            <RatesTabs />
          </div>
          <div className="relative min-h-[380px] lg:min-h-0">
            <div className="tile absolute inset-0"><Img k="class-flow" alt="A class in the open-air shala" sizes="(min-width:1024px) 42vw, 100vw" /></div>
            <div className="absolute inset-x-[var(--gutter)] bottom-[var(--gutter)] z-10 rounded-[var(--radius)] bg-cream p-5 text-ink">
              <h3 className="t-h3">Private yoga & Pilates</h3>
              <p className="t-small mt-1 text-ink/80">A session adapted to your needs and pace, for beginners or a deeper practice.</p>
              <a href={SITE.whatsapp} target="_blank" rel="noopener" className="btn btn-slate mt-3">Contact us <Arrow /></a>
            </div>
          </div>
        </div>
      </section>

      <section id="teachers" className="frame bg-cream" aria-labelledby="teachers-h">
        <TeacherSwitcher />
      </section>

      <section id="classes" className="frame bg-mist/45" aria-labelledby="classes-h">
        <div className="wrap grid min-h-0 grid-rows-[auto_minmax(0,1fr)] gap-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="classes-h" className="t-h2">Our classes</h2>
            <p className="t-small max-w-[62ch] text-ink/75">Classes involve physical activity. Please consult a healthcare provider before starting any new practice.</p>
          </div>
          <ClassSwitcher />
        </div>
      </section>
    </>
  );
}
