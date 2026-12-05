import type { Metadata } from "next";
import { Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSun, Droplets, Sun } from "lucide-react";

export const metadata: Metadata = {
  title: "Live Narangala Mountain Weather",
  description: "Live weather conditions and a five-day forecast for Narangala Mountain in Uva Province, Sri Lanka.",
};
export const revalidate = 600;

const LATITUDE = 7.0409863;
const LONGITUDE = 81.0216805;

type WeatherResponse = {
  current?: { time: string; temperature_2m: number; apparent_temperature: number; relative_humidity_2m: number; precipitation: number; rain: number; showers: number; snowfall: number; weather_code: number; wind_speed_10m: number; wind_direction_10m: number; is_day: number };
  daily?: { time: string[]; weather_code: number[]; temperature_2m_max: number[]; temperature_2m_min: number[]; precipitation_probability_max: number[]; sunrise: string[]; sunset: string[] };
  current_units?: Record<string, string>;
  daily_units?: Record<string, string>;
};

const weatherDescriptions: Record<number, string> = {
  0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
  45: "Fog", 48: "Depositing rime fog", 51: "Light drizzle", 53: "Drizzle", 55: "Dense drizzle",
  56: "Freezing drizzle", 57: "Dense freezing drizzle", 61: "Slight rain", 63: "Moderate rain", 65: "Heavy rain",
  66: "Freezing rain", 67: "Heavy freezing rain", 71: "Slight snow", 73: "Moderate snow", 75: "Heavy snow",
  77: "Snow grains", 80: "Rain showers", 81: "Moderate rain showers", 82: "Violent rain showers",
  85: "Snow showers", 86: "Heavy snow showers", 95: "Thunderstorm", 96: "Thunderstorm with hail", 99: "Severe thunderstorm with hail",
};

function WeatherIcon({ code, size = 26 }: { code: number; size?: number }) {
  if (code === 0) return <Sun size={size} />;
  if (code <= 2) return <CloudSun size={size} />;
  if (code === 45 || code === 48) return <CloudFog size={size} />;
  if (code >= 51 && code <= 57) return <CloudDrizzle size={size} />;
  if (code >= 61 && code <= 67) return <CloudRain size={size} />;
  if (code >= 80 && code <= 82) return <CloudRain size={size} />;
  if (code >= 95) return <CloudLightning size={size} />;
  if (code === 3) return <Cloud size={size} />;
  return <CloudSun size={size} />;
}

function formatDay(date: string, index: number) {
  if (index === 0) return "Today";
  return new Date(`${date}T12:00:00+05:30`).toLocaleDateString("en-LK", { weekday: "short", timeZone: "Asia/Colombo" });
}
function formatTime(date: string) {
  return new Date(date).toLocaleTimeString("en-LK", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Colombo" });
}
function degrees(degrees: number) {
  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return directions[Math.round(degrees / 45) % 8];
}

async function getLiveWeather(): Promise<WeatherResponse | null> {
  const params = new URLSearchParams({
    latitude: String(LATITUDE), longitude: String(LONGITUDE), elevation: "1527",
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,wind_speed_10m,wind_direction_10m",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset",
    timezone: "Asia/Colombo", forecast_days: "5", wind_speed_unit: "kmh",
  });
  try {
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`, { next: { revalidate: 600 } });
    if (!response.ok) return null;
    return await response.json() as WeatherResponse;
  } catch {
    return null;
  }
}

export default async function WeatherPage() {
  const weather = await getLiveWeather();
  const current = weather?.current;
  const days = weather?.daily;
  return (
    <div className="editorial-page weather-page">
      <header className="editorial-hero">
        <span className="eyebrow">CHECK CONDITIONS BEFORE YOUR HIKE</span>
        <h1>Mountain <em>weather.</em></h1>
        <p className="editorial-lead">Live conditions and a short-range forecast for the Narangala summit area. Mountain weather can change quickly, so check again before setting out.</p>
      </header>

      {current && days ? <>
        <section className="weather-current" aria-label="Current weather at Narangala Mountain">
          <div className="weather-current-top">
            <div><span className="eyebrow">LIVE MOUNTAIN CONDITIONS</span><p className="weather-date">Narangala summit area · Updated {formatTime(current.time)}</p></div>
            <span className="weather-icon" aria-hidden="true"><WeatherIcon code={current.weather_code} size={38} /></span>
          </div>
          <div className="weather-temperature">{Math.round(current.temperature_2m)}<span>°C</span></div>
          <p className="weather-condition">{weatherDescriptions[current.weather_code] ?? "Conditions unavailable"}</p>
          <div className="weather-metrics">
            <div><span>Feels like</span><strong>{Math.round(current.apparent_temperature)}°C</strong></div>
            <div><span>Humidity</span><strong>{current.relative_humidity_2m}%</strong></div>
            <div><span>Wind</span><strong>{Math.round(current.wind_speed_10m)} km/h {degrees(current.wind_direction_10m)}</strong></div>
            <div><span>Precipitation</span><strong>{current.precipitation.toFixed(1)} mm</strong></div>
          </div>
          <p className="weather-advice">{current.precipitation > 1 || current.weather_code >= 61 ? "Rain is being observed or forecast nearby. Trails may be slippery; consider postponing the hike if conditions worsen." : current.wind_speed_10m > 30 ? "Strong winds are being reported. Take extra care on exposed ridges and reconsider hiking if gusts increase." : "Conditions shown are model-based estimates for the mountain area. Check the sky and local advice before beginning your hike."}</p>
          <div className="weather-sun-times"><span>Sunrise <strong>{formatTime(days.sunrise[0])}</strong></span><span>Sunset <strong>{formatTime(days.sunset[0])}</strong></span></div>
        </section>

        <section className="forecast-section">
          <div className="section-heading-row"><div><span className="eyebrow">THE NEXT FEW DAYS</span><h2>Five-day forecast</h2></div><span className="forecast-caption">Live forecast</span></div>
          <div className="forecast-grid">{days.time.map((date, index) => <article className="forecast-day" key={date}>
            <span>{formatDay(date, index)}</span><strong><WeatherIcon code={days.weather_code[index]} size={27} /></strong>
            <b>{Math.round(days.temperature_2m_max[index])}° <small>/ {Math.round(days.temperature_2m_min[index])}°</small></b>
            <small>{weatherDescriptions[days.weather_code[index]] ?? "Variable"}</small>
            <small className="forecast-rain"><Droplets size={11} /> {days.precipitation_probability_max[index] ?? 0}% rain</small>
          </article>)}</div>
        </section>
      </> : <div className="empty-state weather-empty"><span className="weather-symbol">☁</span><h2>Live weather is temporarily unavailable</h2><p>Please check again shortly and use local observations before planning your hike.</p></div>}

      <p className="weather-disclaimer">Weather data: Open-Meteo forecast service. Forecasts are estimates for the Narangala summit area, not on-site measurements, and may differ from conditions along the trail. This information is a planning aid, not a safety guarantee.</p>
    </div>
  );
}
