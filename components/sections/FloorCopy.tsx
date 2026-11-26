"use client";

import { site } from "@/content/site";
import { goToEnquiry } from "@/lib/store";
import { Button } from "../ui/Button";

export function FloorCopy({ floor }: { floor: (typeof site.floors)[number] }) {
  return (
    <>
      <p className="eyebrow">
        {String(floor.level).padStart(2, "0")} — {floor.name}
      </p>
      <h2 className="mt-2 text-display-2 text-ink">{floor.title}</h2>
      <p className="mt-3 max-w-measure text-base text-ink-2 md:text-md">{floor.body}</p>
      <p className="mt-2 text-sm text-ink-2">{floor.forWho}</p>
      <ul className="mt-3 flex flex-wrap gap-1" aria-label="On this floor">
        {floor.features.map((x) => (
          <li key={x} className="rounded-full bg-surface-2 px-2 py-1 text-xs font-medium text-ink-2">
            {x}
          </li>
        ))}
      </ul>
      <Button className="mt-4" arrow onClick={() => goToEnquiry(floor.interest)}>
        {floor.cta}
      </Button>
    </>
  );
}
