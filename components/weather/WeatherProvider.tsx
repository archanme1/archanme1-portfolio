"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { DEFAULT_LOCATION, isNum, type WeatherData } from "@/lib/weather";

type Source = "default" | "visitor";
type Status = "loading" | "ready" | "error";

interface WeatherState {
  status: Status;
  data: WeatherData | null;
  source: Source;
  placeName: string;
  /** true once the visitor said no (or location failed) and a manual retry makes sense */
  canRetryLocation: boolean;
  requestLocation: () => void;
}

const Ctx = createContext<WeatherState>({
  status: "loading", data: null, source: "default", placeName: DEFAULT_LOCATION.name, canRetryLocation: false, requestLocation: () => {},
});
export const useWeather = () => useContext(Ctx);

const KEY = "ah.geo.v1"; // { lat, lon, ts } | { declined: true, ts }
const DAY = 24 * 3600 * 1000;

type Stored = { lat: number; lon: number; ts: number } | { declined: true; ts: number };
const readStored = (): Stored | null => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Stored) : null;
  } catch { return null; }
};
const writeStored = (v: Stored) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* storage blocked */ } };

async function fetchWeather(lat: number, lon: number, signal: AbortSignal): Promise<WeatherData> {
  const res = await fetch(`/api/weather?lat=${lat}&lon=${lon}`, { signal });
  if (!res.ok) throw new Error(String(res.status));
  const d = (await res.json()) as WeatherData;
  if (!isNum(d.tempC) || typeof d.kind !== "string") throw new Error("bad payload");
  return d;
}

export function WeatherProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<Status>("loading");
  const [data, setData] = useState<WeatherData | null>(null);
  const [source, setSource] = useState<Source>("default");
  const [canRetry, setCanRetry] = useState(false);
  const abort = useRef<AbortController | null>(null);

  const load = useCallback(async (lat: number, lon: number, src: Source) => {
    abort.current?.abort();
    const ac = new AbortController();
    abort.current = ac;
    try {
      const d = await fetchWeather(lat, lon, ac.signal);
      setData(d); setSource(src); setStatus("ready");
    } catch (e) {
      if ((e as Error).name === "AbortError") return;
      // keep any earlier successful reading; only flag error if we have nothing
      setStatus((s) => (s === "ready" ? s : "error"));
    }
  }, []);

  /** Ask the browser once. Only ever called automatically on first visit, or by the visitor's click. */
  const askBrowser = useCallback(() => {
    if (!("geolocation" in navigator)) { setCanRetry(false); return; }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude: lat, longitude: lon } = pos.coords;
        writeStored({ lat, lon, ts: Date.now() });
        setCanRetry(false);
        void load(lat, lon, "visitor");
      },
      (err) => {
        // Persist only an explicit refusal; transient failures just fall back for this visit.
        if (err.code === err.PERMISSION_DENIED) writeStored({ declined: true, ts: Date.now() });
        setCanRetry(true);
      },
      { timeout: 10000, maximumAge: 3600 * 1000, enableHighAccuracy: false },
    );
  }, [load]);

  useEffect(() => {
    let cancelled = false;
    const stored = readStored();
    const fresh = stored && Date.now() - stored.ts < DAY;
    const later = (fn: () => void) => void Promise.resolve().then(() => !cancelled && fn());

    if (fresh && "lat" in stored) {
      // remembered visitor location: no prompt
      later(() => void load(stored.lat, stored.lon, "visitor"));
    } else {
      // show something immediately from the default location
      later(() => void load(DEFAULT_LOCATION.lat, DEFAULT_LOCATION.lon, "default"));
      if (fresh && "declined" in stored) {
        later(() => setCanRetry(true)); // already said no: never auto-prompt again
      } else {
        // first visit (or stale): ask once, unless the browser already blocked us
        const perm = navigator.permissions?.query({ name: "geolocation" as PermissionName });
        if (!perm) later(askBrowser);
        else perm.then((p) => {
          if (cancelled) return;
          if (p.state === "denied") { writeStored({ declined: true, ts: Date.now() }); setCanRetry(true); }
          else askBrowser();
        }).catch(() => later(askBrowser));
      }
    }
    return () => { cancelled = true; abort.current?.abort(); };
  }, [load, askBrowser]);

  const value = useMemo<WeatherState>(() => ({
    status, data, source,
    placeName: source === "visitor" ? "Your location" : DEFAULT_LOCATION.name,
    canRetryLocation: canRetry && source === "default",
    requestLocation: askBrowser,
  }), [status, data, source, canRetry, askBrowser]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
