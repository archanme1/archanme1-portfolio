"use client";
import { useWeather } from "./WeatherProvider";

/** Compact mono readout in the existing label style: place · temperature · condition. */
export function WeatherReadout({ className = "", align = "right" }: { className?: string; align?: "left" | "right" }) {
  const { status, data, placeName, canRetryLocation, requestLocation } = useWeather();
  const text =
    status === "loading" ? "Reading the sky…" : status === "error" || !data ? "Weather unavailable" : `${data.tempC > 0 ? "+" : ""}${data.tempC}°C — ${data.label}`;
  return (
    <div className={`mono-label ${align === "right" ? "text-right" : ""} ${className}`} aria-live="polite">
      <span className="block">{status === "ready" ? placeName : "Ontario, Canada"}</span>
      <span className="block">{text}</span>
      {canRetryLocation && (
        <button type="button" onClick={requestLocation} className="pointer-events-auto mt-1 underline decoration-amber/60 underline-offset-4 transition-colors hover:text-amber">
          Use my location
        </button>
      )}
    </div>
  );
}
