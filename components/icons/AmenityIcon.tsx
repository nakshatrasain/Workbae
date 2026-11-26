import type React from "react";

/**
 * Workbae thin-line icon set.
 * One grid (32×32), one stroke (1.5), round caps/joins, no fills.
 * Every shape uses pathLength=1 so the stroke-draw animation is uniform (see .icon-draw in globals.css).
 */
const P = { pathLength: 1 } as const;

const icons: Record<string, React.ReactElement> = {
  wifi: (
    <>
      <path {...P} d="M5 12.5a15.5 15.5 0 0 1 22 0" />
      <path {...P} d="M9 16.8a10 10 0 0 1 14 0" />
      <path {...P} d="M12.8 21a4.6 4.6 0 0 1 6.4 0" />
      <circle {...P} cx="16" cy="24.6" r="1" />
    </>
  ),
  power: (
    <>
      <rect {...P} x="5" y="10" width="20" height="12" rx="3" />
      <path {...P} d="M28 14.5v3" />
      <path {...P} d="M16.5 12.5 13 16.5h4.5L15 20" />
    </>
  ),
  ac: (
    <>
      <rect {...P} x="4" y="7" width="24" height="10" rx="2.5" />
      <path {...P} d="M8 13.5h16" />
      <path {...P} d="M10 21c1 1.3 1 2.7 0 4" />
      <path {...P} d="M16 21c1 1.3 1 2.7 0 4" />
      <path {...P} d="M22 21c1 1.3 1 2.7 0 4" />
    </>
  ),
  meeting: (
    <>
      <rect {...P} x="9" y="12" width="14" height="8" rx="2" />
      <path {...P} d="M12 8.5h2M18 8.5h2M12 23.5h2M18 23.5h2" />
      <path {...P} d="M5.5 14v4M26.5 14v4" />
    </>
  ),
  coffee: (
    <>
      <path {...P} d="M7 13h15v6a6 6 0 0 1-6 6h-3a6 6 0 0 1-6-6v-6Z" />
      <path {...P} d="M22 15h1.5a3 3 0 0 1 0 6H22" />
      <path {...P} d="M11.5 5.5c-1 1.2 1 2.3 0 3.5M16 5.5c-1 1.2 1 2.3 0 3.5" />
    </>
  ),
  water: (
    <>
      <path {...P} d="M16 4.5c4.5 5.6 7.5 9.8 7.5 13.5a7.5 7.5 0 0 1-15 0c0-3.7 3-7.9 7.5-13.5Z" />
      <path {...P} d="M12.5 19a3.6 3.6 0 0 0 3 3.2" />
    </>
  ),
  pantry: (
    <>
      <circle {...P} cx="16" cy="16" r="7.5" />
      <circle {...P} cx="16" cy="16" r="4" />
      <path {...P} d="M5 6v6a2 2 0 0 0 2 2M7 6v20M27 6c-2 1.5-2.5 4-2.5 7h2.5M27 6v20" />
    </>
  ),
  printer: (
    <>
      <path {...P} d="M10 11V5h12v6" />
      <rect {...P} x="5" y="11" width="22" height="10" rx="2.5" />
      <path {...P} d="M10 18h12v9H10z" />
      <path {...P} d="M22.5 14.5h1" />
    </>
  ),
  plug: (
    <>
      <path {...P} d="M12 5v6M20 5v6" />
      <path {...P} d="M8.5 11h15v4a7.5 7.5 0 0 1-15 0v-4Z" />
      <path {...P} d="M16 22.5V27" />
    </>
  ),
  parking: (
    <>
      <rect {...P} x="5" y="5" width="22" height="22" rx="5" />
      <path {...P} d="M13 22V10h4.5a3.8 3.8 0 0 1 0 7.6H13" />
    </>
  ),
  booth: (
    <>
      <rect {...P} x="8" y="4" width="16" height="24" rx="2.5" />
      <path {...P} d="M13.3 11.5c-.6 2.8.9 6.5 4 8.3l1.3-1.6a1 1 0 0 1 1.3-.2l1.4.9" />
      <path {...P} d="M13.3 11.5l1.8-.6a1 1 0 0 1 1.2.5l.7 1.6" />
    </>
  ),
  washroom: (
    <>
      <path {...P} d="M7 27V6.5A1.5 1.5 0 0 1 8.5 5h15A1.5 1.5 0 0 1 25 6.5V27" />
      <path {...P} d="M4.5 27h23" />
      <circle {...P} cx="20.5" cy="16.5" r="1" />
    </>
  ),
  security: (
    <>
      <path {...P} d="M16 4.5 6.5 8v7c0 6 4 10.4 9.5 12.5 5.5-2.1 9.5-6.5 9.5-12.5V8L16 4.5Z" />
      <path {...P} d="m11.5 16 3 3 6-6.5" />
    </>
  ),
  safety: (
    <>
      <rect {...P} x="5" y="8" width="22" height="18" rx="3" />
      <path {...P} d="M12 8V5.5h8V8" />
      <path {...P} d="M16 12.5v9M11.5 17h9" />
    </>
  ),
};

export function AmenityIcon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width="32"
      height="32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`icon-draw ${className}`}
    >
      {icons[name]}
    </svg>
  );
}

/** Same family: used in the sticky bar and form success state. */
export function ChatIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M16 5.5a10.5 10.5 0 0 0-9.1 15.7L5.5 26.5l5.4-1.4A10.5 10.5 0 1 0 16 5.5Z" />
      <path d="M12.3 11.5c-.5 2.6.8 5.9 3.6 7.6l1.2-1.4a.9.9 0 0 1 1.1-.2l1.5.8" />
    </svg>
  );
}
