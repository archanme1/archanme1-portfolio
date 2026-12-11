export type WeatherKind = "clear" | "cloudy" | "fog" | "drizzle" | "rain" | "thunder" | "snow";

export interface WeatherData {
  kind: WeatherKind;
  label: string;
  tempC: number;
  isDay: boolean;
}

/** Fallback location when the visitor declines or geolocation is unavailable. */
export const DEFAULT_LOCATION = { lat: 43.3616, lon: -80.3144, name: "Cambridge, ON" } as const;

/** Open-Meteo WMO weather interpretation codes → our kinds + readable labels. */
export function interpretCode(code: number): { kind: WeatherKind; label: string } {
  if (code === 0) return { kind: "clear", label: "Clear" };
  if (code === 1) return { kind: "clear", label: "Mostly clear" };
  if (code === 2) return { kind: "cloudy", label: "Partly cloudy" };
  if (code === 3) return { kind: "cloudy", label: "Overcast" };
  if (code === 45 || code === 48) return { kind: "fog", label: "Fog" };
  if (code >= 51 && code <= 55) return { kind: "drizzle", label: "Drizzle" };
  if (code === 56 || code === 57) return { kind: "drizzle", label: "Freezing drizzle" };
  if (code === 61) return { kind: "rain", label: "Light rain" };
  if (code === 63) return { kind: "rain", label: "Rain" };
  if (code === 65) return { kind: "rain", label: "Heavy rain" };
  if (code === 66 || code === 67) return { kind: "rain", label: "Freezing rain" };
  if (code === 71) return { kind: "snow", label: "Light snow" };
  if (code === 73) return { kind: "snow", label: "Snow" };
  if (code === 75) return { kind: "snow", label: "Heavy snow" };
  if (code === 77) return { kind: "snow", label: "Snow grains" };
  if (code >= 80 && code <= 82) return { kind: "rain", label: "Rain showers" };
  if (code === 85 || code === 86) return { kind: "snow", label: "Snow showers" };
  if (code >= 95) return { kind: "thunder", label: "Thunderstorm" };
  return { kind: "cloudy", label: "Cloudy" };
}

export const isNum = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n);
