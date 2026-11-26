import { site } from "@/content/site";

/** Typeset placeholder logo. TODO: swap for the real logo by setting site.logo. */
export function Wordmark({ className = "" }: { className?: string }) {
  if (site.logo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={site.logo} alt={site.name} className={`h-6 w-auto ${className}`} />;
  }
  return (
    <span className={`font-display text-lg font-medium leading-none tracking-[-0.02em] ${className}`}>
      Work<span className="italic text-accent-text">bae</span>
    </span>
  );
}
