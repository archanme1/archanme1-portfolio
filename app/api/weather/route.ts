import { interpretCode, isNum, type WeatherData } from "@/lib/weather";

/**
 * Server-side proxy for current weather (Open-Meteo: free, no API key).
 * Keeping it here means the provider can be swapped for a keyed API later without
 * exposing credentials to the browser, and coordinates are rounded before leaving our server.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const lat = Number(searchParams.get("lat"));
  const lon = Number(searchParams.get("lon"));
  if (!isNum(lat) || !isNum(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
    return Response.json({ error: "invalid coordinates" }, { status: 400 });
  }
  // ~1 km precision is plenty for weather and avoids forwarding exact positions.
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", lat.toFixed(2));
  url.searchParams.set("longitude", lon.toFixed(2));
  url.searchParams.set("current", "temperature_2m,weather_code,is_day");
  url.searchParams.set("timezone", "auto");

  try {
    const res = await fetch(url, { next: { revalidate: 600 }, signal: AbortSignal.timeout(6000) });
    if (!res.ok) throw new Error(`upstream ${res.status}`);
    const json = (await res.json()) as { current?: { temperature_2m?: unknown; weather_code?: unknown; is_day?: unknown } };
    const c = json.current;
    if (!c || !isNum(c.temperature_2m) || !isNum(c.weather_code)) throw new Error("unexpected payload");
    const { kind, label } = interpretCode(c.weather_code);
    const data: WeatherData = { kind, label, tempC: Math.round(c.temperature_2m), isDay: c.is_day === 1 };
    return Response.json(data, { headers: { "Cache-Control": "public, max-age=300, stale-while-revalidate=600" } });
  } catch {
    return Response.json({ error: "weather unavailable" }, { status: 502 });
  }
}
