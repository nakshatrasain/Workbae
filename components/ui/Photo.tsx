import Image from "next/image";
import type { Photo as PhotoT } from "@/content/site";

const ratioClass: Record<PhotoT["ratio"], string> = {
  "4/5": "aspect-[4/5]",
  "16/9": "aspect-video",
  "1/1": "aspect-square",
};

/**
 * Every image on the site goes through here: fixed ratio set, shared grade overlay,
 * explicit focal point. Without a `src` it renders a designed warm placeholder
 * labelled with the shot to take (see PHOTO_SHOTLIST.md).
 */
export function Photo({
  photo,
  sizes,
  className = "",
  rounded = "rounded-lg",
  priority = false,
  tone = 0,
}: {
  photo: PhotoT;
  sizes: string;
  className?: string;
  rounded?: string;
  priority?: boolean;
  /** 0..1 shifts placeholder from morning sand to evening amber */
  tone?: number;
}) {
  return (
    <div className={`photo-grade ${ratioClass[photo.ratio]} ${rounded} bg-surface-2 ${className}`}>
      {photo.src ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          style={{ objectPosition: photo.position ?? "50% 50%" }}
        />
      ) : (
        <Placeholder label={photo.label} alt={photo.alt} tone={tone} />
      )}
    </div>
  );
}

function Placeholder({ label, alt, tone }: { label: string; alt: string; tone: number }) {
  // light from top-left: brightest blob top-left, warm shadow mass bottom-right
  const hiA = mix([250, 238, 220], [255, 214, 168], tone);
  const midA = mix([222, 203, 178], [214, 150, 102], tone);
  const loA = mix([168, 140, 112], [96, 58, 38], tone);
  return (
    <div
      role="img"
      aria-label={`Photo coming soon: ${alt}`}
      className="absolute inset-0"
      style={{
        background: `radial-gradient(90% 70% at 18% 12%, rgb(${hiA}) 0%, transparent 70%),
          radial-gradient(80% 80% at 85% 90%, rgb(${loA}) 0%, transparent 75%),
          linear-gradient(150deg, rgb(${midA}), rgb(${loA}))`,
      }}
    >
      <div className="absolute inset-0 opacity-60" style={{ backdropFilter: "blur(24px)" }} />
      <span className="absolute bottom-2 left-2 right-2 flex items-center gap-1 text-xs font-medium"
        style={{ color: tone > 0.55 ? "rgba(245,241,234,0.85)" : "rgba(22,20,18,0.72)" }}>
        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden className="shrink-0">
          <rect x="1.5" y="3.5" width="13" height="10" rx="2" fill="none" stroke="currentColor" />
          <circle cx="8" cy="8.5" r="2.5" fill="none" stroke="currentColor" />
        </svg>
        <span className="truncate">{label}</span>
      </span>
    </div>
  );
}

function mix(a: number[], b: number[], t: number) {
  return a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(" ");
}
