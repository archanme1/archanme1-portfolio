"use client";
import { useSyncExternalStore } from "react";

const noop = () => () => {};
/** Current date as a stable ISO-day string on the client; null during SSR/hydration (so statuses are never frozen at build time). */
export function useToday(): Date | null {
  const iso = useSyncExternalStore(
    noop,
    () => new Date().toISOString().slice(0, 10),
    () => null,
  );
  return iso ? new Date(`${iso}T12:00:00`) : null;
}
