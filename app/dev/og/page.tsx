import { notFound } from "next/navigation";
import { headline, proofLine, site } from "@/content/site";

/** Dev-only: the 1200×630 Open Graph card. Captured to /public/og.jpg by scripts/render-posters.mjs. */
export default function OgPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <div className="theme-dark relative h-[630px] w-[1200px] overflow-hidden" style={{ background: "var(--hero-light)" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/poster/hero-desktop.webp" alt="" className="absolute right-[-120px] top-[-10px] h-[700px] w-auto" />
      <div className="relative flex h-full w-[620px] flex-col justify-between p-8">
        <span className="font-display text-2xl leading-none tracking-[-0.02em] text-ink">
          Work<span className="italic text-accent-text">bae</span>
        </span>
        <div>
          <p className="eyebrow">Coworking · Malviya Nagar, Jaipur</p>
          <h1 className="mt-2 font-display text-[64px] leading-[1.04] tracking-[-0.02em] text-ink">{headline}</h1>
          <p className="mt-4 text-md text-ink-2">{proofLine}</p>
        </div>
        <span className="inline-flex w-fit items-center rounded-full bg-accent px-4 py-2 text-base font-semibold text-accent-on">
          {site.hero.primaryCta} →
        </span>
      </div>
    </div>
  );
}
