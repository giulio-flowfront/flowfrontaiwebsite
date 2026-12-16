"use client";

import { useSyncExternalStore } from "react";

/**
 * The kind of business a visitor picked in the sample inbox, shared with the "Get started" form so
 * the form already knows it. Null until the visitor picks one or arrives on a link that names one.
 */
export type BusinessTypeId = "trades" | "clinic" | "salon" | "medspa" | "auto" | "office";

let picked: BusinessTypeId | null = null;
const listeners = new Set<() => void>();

export function pickBusinessType(id: BusinessTypeId) {
  if (picked === id) return;
  picked = id;
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function usePickedBusinessType(): BusinessTypeId | null {
  return useSyncExternalStore(
    subscribe,
    () => picked,
    () => null,
  );
}

/** Links such as flowfrontai.com/?for=home-services open the sample inbox on that kind of business. */
const LINK_NAMES: Record<string, BusinessTypeId> = {
  "home-services": "trades",
  trades: "trades",
  hvac: "trades",
  plumbing: "trades",
  clinic: "clinic",
  clinics: "clinic",
  salon: "salon",
  "med-spa": "medspa",
  medspa: "medspa",
  "auto-shop": "auto",
  auto: "auto",
  office: "office",
};

export function businessTypeFromLink(search: string): BusinessTypeId | null {
  const value = new URLSearchParams(search).get("for");
  return value ? (LINK_NAMES[value.trim().toLowerCase()] ?? null) : null;
}
