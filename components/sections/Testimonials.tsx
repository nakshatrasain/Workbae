import { site } from "@/content/site";
import { SectionHeader } from "../ui/SectionHeader";

/** Hidden automatically while site.testimonials is empty (shows a designed hint in development only). */
export function Testimonials() {
  const items = site.testimonials;
  if (!items.length) {
    if (process.env.NODE_ENV === "production") return null;
    return (
      <section aria-label="Testimonials placeholder" className="container-x pb-12">
        <div className="grid gap-3 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex aspect-[4/5] flex-col justify-end rounded-lg p-3 shadow-[inset_0_0_0_1px_var(--c-line)] md:aspect-square">
              <p className="font-display text-lg text-ink-muted">&ldquo;A real member&apos;s words go here.&rdquo;</p>
              <p className="mt-2 text-xs text-ink-2">Dev only · add quotes to site.testimonials in content/site.ts</p>
            </div>
          ))}
        </div>
      </section>
    );
  }
  return (
    <section aria-labelledby="testimonials-title" className="section-y">
      <div className="container-x">
        <SectionHeader id="testimonials-title" eyebrow="Members" title="In their words." />
        <ul className="mt-8 grid gap-3 md:grid-cols-3">
          {items.map((t, i) => (
            <li key={t.name} data-reveal className={`flex flex-col justify-between rounded-lg p-4 ${i === 0 ? "bg-surface-1 shadow-2 md:row-span-2" : "bg-surface-2"}`}>
              <blockquote className={`font-display text-ink ${i === 0 ? "text-xl" : "text-lg"}`}>&ldquo;{t.quote}&rdquo;</blockquote>
              <p className="mt-4 flex items-center gap-2 text-sm">
                {t.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={t.photo} alt="" width={40} height={40} className="h-5 w-5 rounded-full object-cover" />
                )}
                <span>
                  <span className="block font-semibold text-ink">{t.name}</span>
                  <span className="text-ink-2">
                    {t.role}
                    {t.company ? `, ${t.company}` : ""}
                  </span>
                </span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
