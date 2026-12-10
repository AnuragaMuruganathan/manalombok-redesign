"use client";
import { useState, type FormEvent } from "react";
import { SITE } from "@/lib/site";
import { Arrow } from "./Icons";

/** No backend: composes an email to Mana in the visitor's mail app. */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Enquiry from ${f.get("name")}`);
    const body = encodeURIComponent(`${f.get("message")}\n\n${f.get("name")}\n${f.get("email")}`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };
  const field = "w-full rounded-[14px] border border-ink/20 bg-white px-4 py-2.5 text-[17px] transition-[border-color,box-shadow] focus-visible:border-sage-deep focus-visible:shadow-[0_0_0_3px_rgba(76,111,83,.35)]";
  return (
    <form onSubmit={onSubmit} className="grid gap-2.5">
      <h2 className="t-h2">Send a message</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-[16px]">Your name<input name="name" required autoComplete="name" className={field} /></label>
        <label className="grid gap-1 text-[16px]">Your email<input name="email" type="email" required autoComplete="email" spellCheck={false} className={field} /></label>
      </div>
      <label className="grid gap-1 text-[16px]">Your message<textarea name="message" required rows={3} className={`${field} resize-none`} /></label>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <button type="submit" className="btn btn-sage w-fit">Send message <Arrow /></button>
        <p className="t-small text-ink/75" aria-live="polite">{sent ? "Your email app should open with the message ready to send." : ""}</p>
      </div>
    </form>
  );
}
