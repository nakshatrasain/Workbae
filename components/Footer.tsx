import { site } from "@/content/site";
import { Wordmark } from "./ui/Wordmark";

export function Footer() {
  const a = site.address;
  const year = new Date().getFullYear();
  const link = "inline-flex min-h-tap items-center text-base text-ink underline decoration-line underline-offset-[6px] transition-colors duration-fast hover:decoration-current";
  return (
    <footer className="theme-dark pb-16 pt-12 lg:pb-8">
      <div className="container-x grid-12 gap-y-6">
        <div className="col-span-4 md:col-span-4">
          <Wordmark className="!text-xl" />
          <p className="mt-2 max-w-[28ch] text-sm text-ink-2">Premium coworking in Malviya Nagar, Jaipur.</p>
        </div>
        <div className="col-span-4 md:col-span-4">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ink-2">Visit</h2>
          <address className="mt-2 not-italic text-base text-ink">
            {a.line1}, {a.line2}, {a.city}, {a.state} {a.postcode}
          </address>
          <p className="mt-2 text-base text-ink-2">{site.hours.label}</p>
        </div>
        <div className="col-span-4 md:col-span-4">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ink-2">Talk to us</h2>
          <ul className="mt-1">
            <li>
              <a className={link} href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noopener noreferrer">
                WhatsApp {site.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a className={link} href={`https://instagram.com/${site.contact.instagram}`} target="_blank" rel="noopener noreferrer">
                Instagram @{site.contact.instagram}
              </a>
            </li>
            <li>
              <a className={link} href={`mailto:${site.contact.email}`}>
                {site.contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container-x mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-xs text-ink-2">
        <span>© {year} {site.name}</span>
        <span className="flex items-center gap-1">
          <span aria-hidden className="rule-30 !w-2" />
          {site.footer.madeIn}
        </span>
      </div>
    </footer>
  );
}
