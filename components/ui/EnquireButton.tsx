"use client";

import type { InterestId } from "@/content/site";
import { site } from "@/content/site";
import { goToEnquiry } from "@/lib/store";
import { Button } from "./Button";

export function EnquireButton({ interest, label = site.hero.primaryCta, size = "lg" }: { interest?: InterestId; label?: string; size?: "md" | "lg" }) {
  return (
    <Button size={size} arrow onClick={() => goToEnquiry(interest)}>
      {label}
    </Button>
  );
}
