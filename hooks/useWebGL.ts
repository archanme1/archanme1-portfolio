"use client";
import { useSyncExternalStore } from "react";
import { hasWebGL } from "@/lib/webgl";

let cached: boolean | null = null;
const noop = () => () => {};
/** null on the server / first render, then true|false. */
export function useWebGL(): boolean | null {
  return useSyncExternalStore(
    noop,
    () => (cached ??= hasWebGL()),
    () => null,
  );
}
