import { site } from "@/content/site";
import { ButtonLink } from "../ui/Button";
import { EnquireButton } from "../ui/EnquireButton";
import { SectionHeader } from "../ui/SectionHeader";

export function Location() {
  const a = site.address;
  return (
    <section id="location" aria-labelledby="location-title" className="section-y bg-surface-2">
      <div className="container-x grid-12 gap-y-8">
        <div className="col-span-4 md:col-span-12 lg:col-span-5">
          <SectionHeader id="location-title" eyebrow="Location" title="On Tonk Road, by Durgapura Bus Stand." />
          <address className="mt-4 not-italic text-md text-ink" data-reveal>
            {a.line1}
            <br />
            {a.line2}
            <br />
            {a.city}, {a.state} {a.postcode}
          </address>
          <p className="mt-2 text-base text-ink-2" data-reveal>
            {site.hours.label}
          </p>
          <ul className="mt-5" data-reveal aria-label="Nearby">
            {site.landmarks.filter((l) => !/TODO/i.test(l.name)).map((l) => (
              <li key={l.name} className="flex justify-between gap-2 border-t border-line py-2 text-sm last:border-b">
                <span className="text-ink">{l.name}</span>
                {l.distance && !/TODO/i.test(l.distance) && <span className="text-ink-2">{l.distance}</span>}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2" data-reveal>
            <EnquireButton />
            <ButtonLink variant="secondary" size="lg" href={a.mapsUrl} target="_blank" rel="noopener noreferrer">
              Open in Google Maps
            </ButtonLink>
          </div>
        </div>
        <div className="col-span-4 md:col-span-12 lg:col-span-6 lg:col-start-7" data-reveal>
          <MapIllustration />
        </div>
      </div>
    </section>
  );
}

/**
 * Stylised, not-to-scale map. Orthogonal street grid + one road on the 30° signature angle.
 * Tonk Road runs north–south; the pin sits beside it near Durgapura Bus Stand.
 */
function MapIllustration() {
  const blocks: [number, number, number, number][] = [];
  const cols = [24, 104, 316, 396, 476];
  const rows = [24, 112, 200, 288, 376, 464];
  cols.forEach((x) => rows.forEach((y) => blocks.push([x, y, 64, 72])));
  return (
    <figure className="overflow-hidden rounded-lg bg-surface-1 shadow-2">
      <svg viewBox="0 0 560 560" role="img" aria-labelledby="map-t map-d" className="block h-auto w-full">
        <title id="map-t">Map: Workbae on Tonk Road</title>
        <desc id="map-d">Stylised map showing Workbae on Tonk Road, Malviya Nagar, next to Durgapura Bus Stand. Not to scale.</desc>
        <rect width="560" height="560" fill="var(--c-surface-1)" />
        {/* city blocks */}
        {blocks.map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} rx="8" fill="var(--c-surface-2)" />
        ))}
        {/* 30° cross road */}
        <path d="M0 412 L560 89" stroke="var(--c-bg)" strokeWidth="22" />
        <path d="M0 412 L560 89" stroke="var(--c-line)" strokeWidth="1" strokeDasharray="6 8" />
        {/* Tonk Road (N–S), the main artery */}
        <rect x="200" y="0" width="96" height="560" fill="var(--c-bg)" />
        <line x1="248" y1="0" x2="248" y2="560" stroke="var(--c-muted)" strokeWidth="1" strokeDasharray="10 10" />
        <text x="226" y="540" transform="rotate(-90 226 540)" className="fill-[var(--c-text-2)]" style={{ font: "600 12px var(--font-text)", letterSpacing: "0.14em" }}>
          TONK ROAD
        </text>
        {/* Durgapura Bus Stand */}
        <g transform="translate(316 222)">
          <rect width="64" height="24" rx="8" fill="var(--c-text)" />
          <path d="M14 8h12v8H14zM16 16v2M24 16v2" stroke="var(--c-bg)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <text x="72" y="16" className="fill-[var(--c-text)]" style={{ font: "500 12px var(--font-text)" }}>
            Durgapura Bus Stand
          </text>
        </g>
        {/* Workbae pin */}
        <g transform="translate(150 236)">
          <circle r="28" fill="var(--c-accent)" opacity="0.12" />
          <path d="M0 0c-10-12-16-20-16-28a16 16 0 0 1 32 0c0 8-6 16-16 28Z" fill="var(--c-accent)" transform="translate(0 2)" />
          <circle cy="-26" r="6" fill="var(--c-on-accent)" />
          <text x="-80" y="34" className="fill-[var(--c-text)]" style={{ font: "400 20px var(--font-display)" }}>
            Workbae
          </text>
          <text x="-80" y="52" className="fill-[var(--c-text-2)]" style={{ font: "500 11px var(--font-text)" }}>
            K-22, Income Tax Colony
          </text>
        </g>
        <text x="540" y="548" textAnchor="end" className="fill-[var(--c-text-2)]" style={{ font: "500 11px var(--font-text)" }}>
          Not to scale · N ↑
        </text>
      </svg>
    </figure>
  );
}
