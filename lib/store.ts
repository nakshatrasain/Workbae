"use client";

import { useSyncExternalStore } from "react";
import type { InterestId } from "@/content/site";

/**
 * Tiny global store: which interest the visitor picked from a plan card or floor panel.
 * The form subscribes and pre-selects it.
 */
type State = { interest: InterestId | null; nonce: number };
let state: State = { interest: null, nonce: 0 };
const listeners = new Set<() => void>();

export function selectInterest(id: InterestId | null) {
  state = { interest: id, nonce: state.nonce + 1 };
  listeners.forEach((l) => l());
}

export function useSelectedInterest() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
    () => state,
  );
}

/** Smooth-scroll to an anchor. Uses Lenis when present, native otherwise. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: { scrollTo: (t: Element, o?: object) => void } }).__lenis;
  if (lenis) lenis.scrollTo(el, { offset: -16, duration: 1.2 });
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Go to the form, optionally pre-selecting an interest. */
export function goToEnquiry(interest?: InterestId | null) {
  if (interest !== undefined) selectInterest(interest);
  scrollToId("enquire");
}
