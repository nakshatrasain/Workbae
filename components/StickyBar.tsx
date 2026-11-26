"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { goToEnquiry } from "@/lib/store";
import { Button } from "./ui/Button";
import { ChatIcon } from "./icons/AmenityIcon";

/** Mobile-only bottom bar: appears once the hero CTA has scrolled away, hides while the form is on screen. */
export function StickyBar() {
  const [pastHero, setPastHero] = useState(false);
  const [atForm, setAtForm] = useState(false);

  useEffect(() => {
    const cta = document.getElementById("hero-cta");
    const form = document.getElementById("enquire");
    const ios: IntersectionObserver[] = [];
    if (cta) {
      const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0));
      io.observe(cta);
      ios.push(io);
    }
    if (form) {
      const io = new IntersectionObserver(([e]) => setAtForm(e.isIntersecting), { rootMargin: "0px 0px -30% 0px" });
      io.observe(form);
      ios.push(io);
    }
    return () => ios.forEach((io) => io.disconnect());
  }, []);

  const show = pastHero && !atForm;
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-bar px-pad-x pt-1 transition-[transform,opacity] duration-base ease lg:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
      style={{ paddingBottom: "max(var(--s-2), env(safe-area-inset-bottom))" }}
      aria-hidden={!show}
    >
      <div className="theme-dark flex items-center gap-1 rounded-full p-1 shadow-3">
        <Button className="flex-1" arrow onClick={() => goToEnquiry()} tabIndex={show ? 0 : -1}>
          {site.hero.primaryCta}
        </Button>
        <a
          href={`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent("Hi Workbae, I'd like to know more.")}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Workbae on WhatsApp"
          tabIndex={show ? 0 : -1}
          className="grid h-tap w-6 shrink-0 place-items-center rounded-full text-ink shadow-[inset_0_0_0_1px_var(--c-line)]"
        >
          <ChatIcon />
        </a>
      </div>
    </div>
  );
}
