"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";
import { Chevron, CloseIcon, MenuIcon } from "./Icons";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      const el = document.activeElement;
      if (el instanceof HTMLElement && el.closest(".has-dd")) el.closest(".has-dd")?.querySelector<HTMLElement>("a")?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string, children?: { href: string }[]) =>
    pathname === href || !!children?.some((c) => c.href.split("#")[0] === pathname);

  return (
    <header className="sticky top-0 z-50 h-[var(--header-h)] border-b border-ink/10 bg-cream/95 backdrop-blur-md">
      <div className="flex h-full items-center justify-between gap-6 px-[var(--gutter)]">
        <Link href="/" aria-label="Mana Lombok home" className="shrink-0" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-600.webp" srcSet="/brand/logo-600.webp 600w, /brand/logo-1200.webp 1200w" sizes="180px" width={1200} height={250} alt="Mana" className="h-[34px] w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-7 text-[length:var(--nav-size)]">
            {NAV.map((item) => (
              <li key={item.href} className={item.children ? "has-dd relative" : undefined}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href, item.children) ? "page" : undefined}
                  className="link-draw inline-flex items-center gap-1.5 py-2 aria-[current=page]:text-sage-deep"
                >
                  {item.label}
                  {item.children && <Chevron />}
                </Link>
                {item.children && (
                  <div className="dropdown absolute left-1/2 top-full -translate-x-1/2 pt-3">
                    <ul className="min-w-[270px] rounded-[18px] border border-ink/10 bg-cream p-2 shadow-[0_18px_50px_-20px_rgba(46,49,66,.35)]">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="block rounded-xl px-4 py-2.5 transition-colors hover:bg-sand">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a href={SITE.booking} target="_blank" rel="noopener" className="btn btn-sage hidden sm:inline-flex">
            Book now
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-ink/20 xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-[var(--header-h)] h-[calc(100dvh-var(--header-h))] overflow-y-auto overscroll-contain border-t border-ink/10 bg-cream px-[var(--gutter)] py-6 xl:hidden">
          <ul className="grid gap-1 text-[22px]">
            <li><Link href="/" onClick={() => setOpen(false)} className="block py-3">Home</Link></li>
            {NAV.map((item) => (
              <li key={item.href} className="border-t border-ink/10">
                <div className="flex items-center justify-between">
                  <Link href={item.href} onClick={() => setOpen(false)} className="block flex-1 py-3">{item.label}</Link>
                  {item.children && (
                    <button
                      type="button"
                      aria-label={`Show ${item.label} pages`}
                      aria-expanded={expanded === item.href}
                      onClick={() => setExpanded((e) => (e === item.href ? null : item.href))}
                      className="grid h-11 w-11 place-items-center"
                    >
                      <Chevron className={`h-4 w-4 transition-transform ${expanded === item.href ? "rotate-180" : ""}`} />
                    </button>
                  )}
                </div>
                {item.children && expanded === item.href && (
                  <ul className="grid gap-1 pb-3 pl-4 text-[18px]">
                    {item.children.map((c) => (
                      <li key={c.href}><Link href={c.href} onClick={() => setOpen(false)} className="block py-2 text-ink/80">{c.label}</Link></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="border-t border-ink/10"><Link href="/faqs" onClick={() => setOpen(false)} className="block py-3">FAQs</Link></li>
            <li className="border-t border-ink/10"><Link href="/contact" onClick={() => setOpen(false)} className="block py-3">Contact</Link></li>
          </ul>
          <a href={SITE.booking} target="_blank" rel="noopener" className="btn btn-sage mt-6 w-full">Book now</a>
        </div>
      )}
    </header>
  );
}
