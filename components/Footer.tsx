import Link from "next/link";
import { SITE } from "@/lib/site";
import { Facebook, Instagram, WhatsApp } from "./Icons";
import FooterHeight from "./FooterHeight";

const LINKS = [
  ["Retreats & training", "/retreats-training"],
  ["Accommodation", "/accommodation"],
  ["Yoga", "/yoga"],
  ["Spa", "/spa"],
  ["Restaurant", "/restaurant"],
  ["Cinema", "/cinema"],
  ["About", "/about"],
  ["FAQs", "/faqs"],
  ["Contact", "/contact"],
];

export default function Footer() {
  return (
    <footer id="site-footer" className="on-dark bg-slate text-cream">
      <FooterHeight />
      <div className="grid items-center gap-x-10 gap-y-5 px-[var(--gutter)] pt-6 pb-4 md:grid-cols-[auto_1fr_auto]">
        <Link href="/" aria-label="Mana Lombok home" className="block w-[104px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-white-1000.webp" width={1000} height={650} alt="Mana" loading="lazy" className="h-auto w-full" />
        </Link>
        <nav aria-label="Footer">
          <ul className="grid w-fit grid-cols-2 gap-x-12 gap-y-1 text-[length:var(--nav-size)] sm:grid-cols-3 md:mx-auto">
            {LINKS.map(([label, href]) => (
              <li key={href}><Link href={href} className="link-draw">{label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="grid content-start gap-1 text-[length:var(--nav-size)]">
          <a href={SITE.phoneHref} className="link-draw w-fit">{SITE.phone}</a>
          <a href={`mailto:${SITE.email}`} className="link-draw w-fit">{SITE.email}</a>
          <div className="mt-1.5 flex gap-2">
            <a href={SITE.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-full border border-cream/30 transition-colors hover:bg-cream hover:text-ink"><Instagram /></a>
            <a href={SITE.facebook} target="_blank" rel="noopener" aria-label="Facebook" className="grid h-11 w-11 place-items-center rounded-full border border-cream/30 transition-colors hover:bg-cream hover:text-ink"><Facebook /></a>
            <a href={SITE.whatsapp} target="_blank" rel="noopener" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full border border-cream/30 transition-colors hover:bg-cream hover:text-ink"><WhatsApp /></a>
          </div>
        </div>
      </div>
      <p className="border-t border-cream/15 px-[var(--gutter)] py-2.5 text-[14px] text-cream/75">© 2026 Mana Retreat Lombok, Kuta, Lombok. Book direct for the best price, pay on arrival.</p>
    </footer>
  );
}
