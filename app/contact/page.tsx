import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Facebook, Instagram, WhatsApp } from "@/components/Icons";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Mana Eco Retreat Lombok by email, phone or WhatsApp. Jl. Baturiti I, Kuta, Lombok Tengah.",
};

export default function ContactPage() {
  return (
    <section className="frame bg-cream" aria-labelledby="contact-h">
      <div className="grid min-h-0 gap-[var(--gap)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)_minmax(0,0.9fr)]">
        <div className="wrap grid content-center gap-4 bg-slate text-cream on-dark">
          <h1 id="contact-h" className="t-h1">Contact Mana</h1>
          <p className="t-small text-cream/80">We will get back to you as soon as possible. Please check your spam folder for our reply.</p>
          <ul className="grid gap-2 text-[length:var(--nav-size)]">
            <li><a href={SITE.phoneHref} className="link-draw">{SITE.phone}</a></li>
            <li><a href={`mailto:${SITE.email}`} className="link-draw">{SITE.email}</a></li>
            <li className="text-cream/80">{SITE.address}</li>
          </ul>
          <div className="flex gap-2">
            <a href={SITE.whatsapp} target="_blank" rel="noopener" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full border border-cream/30 hover:bg-cream hover:text-ink"><WhatsApp /></a>
            <a href={SITE.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-full border border-cream/30 hover:bg-cream hover:text-ink"><Instagram /></a>
            <a href={SITE.facebook} target="_blank" rel="noopener" aria-label="Facebook" className="grid h-11 w-11 place-items-center rounded-full border border-cream/30 hover:bg-cream hover:text-ink"><Facebook /></a>
          </div>
        </div>
        <div className="wrap grid content-center">
          <ContactForm />
        </div>
        <div className="relative min-h-[360px] lg:min-h-0">
          <iframe
            title="Map to Mana Lombok"
            src="https://maps.google.com/maps?q=Mana%20Retreat%20and%20Yoga%2C%20Kuta%2C%20Lombok&t=m&z=15&output=embed"
            className="absolute inset-0 h-full w-full border-0 grayscale-[30%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
