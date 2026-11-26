"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { goToEnquiry, scrollToId } from "@/lib/store";
import { Button } from "./ui/Button";
import { Wordmark } from "./ui/Wordmark";

/** Transparent (bone text) over the dark hero, solid bone once you leave it. */
export function Nav() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-end");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setSolid(e.boundingClientRect.top < 64), {
      threshold: [0, 1],
      rootMargin: "-64px 0px 0px 0px",
    });
    io.observe(hero);
    const onScroll = () => setSolid(hero.getBoundingClientRect().top < 64);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-nav transition-[background-color,box-shadow,color] duration-base ease ${
        solid ? "bg-bg text-ink shadow-1" : "theme-dark !bg-transparent text-ink"
      }`}
      style={solid ? undefined : { backgroundImage: "linear-gradient(var(--c-bg) 0%, rgba(22,20,18,0.6) 55%, rgba(22,20,18,0) 100%)" }}
    >
      <nav aria-label="Main" className="container-x flex h-8 items-center justify-between gap-3 md:h-10">
        <a href="#top" onClick={(e) => (e.preventDefault(), scrollToId("top"))} aria-label="Workbae, back to top">
          <Wordmark />
        </a>
        <ul className="hidden items-center gap-5 md:flex">
          {site.nav.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => (e.preventDefault(), scrollToId(l.href.slice(1)))}
                className="inline-flex min-h-tap items-center text-sm font-medium text-ink-2 transition-colors duration-fast hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <Button size="md" onClick={() => goToEnquiry()}>
          {site.hero.primaryCta}
        </Button>
      </nav>
    </header>
  );
}
