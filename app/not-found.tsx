import Link from "next/link";

export default function NotFound() {
  return (
    <section className="frame bg-sand">
      <div className="wrap grid content-center justify-items-center gap-5 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/symbol-green-240.webp" srcSet="/brand/symbol-green-240.webp 240w, /brand/symbol-green-600.webp 600w" sizes="80px" alt="" width={600} height={686} className="h-auto w-20" />
        <h1 className="t-h1">This path leads nowhere</h1>
        <p className="t-lead text-ink/75">The page you are looking for has moved or no longer exists.</p>
        <Link href="/" className="btn btn-sage">Back to Mana</Link>
      </div>
    </section>
  );
}
