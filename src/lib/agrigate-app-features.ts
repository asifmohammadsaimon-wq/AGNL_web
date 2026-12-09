
import { serviceDescription } from "@/lib/agrigate-app-services";

// Feature information
export const featureCopy = {
  marketplace: {
    title: "Marketplace",
    description: serviceDescription,
  },
  community: {
    title: "Community Hub",
    description:
      "Agrigate brings farmers, retailers, and agri-enthusiasts into one interactive community.",
  },
  weather: {
    title: "Weather Forecast",
    description:
      "Receive accurate weather forecasts to help farmers plan farm activities, reduce risks, and safeguard livestock and crops.",
  },
  prices: {
    title: "Daily Regional Price Update",
    description:
      "Get daily updates on regional market prices for crops and livestock. Farmers can make informed decisions about selling.",
  },
} as const;


// Weather API URL
const WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=23.685&longitude=90.3563&current=temperature_2m,apparent_temperature,is_day,weather_code,relative_humidity_2m,wind_speed_10m&hourly=precipitation_probability&timezone=auto&forecast_days=1";


// Default weather data
const weatherFallback = {
  icon: "SUN",
  date: "Thu, Mar 05",
  temperature: "33°",
  feelsLike: "Feels like 31°",
  condition: "clear sky",
  stats: [
    { value: "16km/h", label: "Wind speed" },
    { value: "0%", label: "Chance of rain" },
    { value: "22%", label: "Humidity" },
  ],
} as const;
// Load weather data
async function loadWeatherSnapshot() {
  try {
    const response = await fetch(WEATHER_URL, {
      next: { revalidate: 300 },
    });

    const data = await response.json();
    const current = data.current;

    if (!response.ok || !current) return weatherFallback;

    const code = current.weather_code;

    // Weather icon
    const icon =
      code === 0
        ? current.is_day ? "SUN" : "MOON"
        : code <= 3 ? "CLOUDY"
        : code <= 67 ? "RAIN"
        : code <= 77 ? "SNOW"
        : code <= 99 ? "STORM"
        : "CLOUDY";

    // Weather condition
    const condition =
      code === 0 ? "clear sky"
        : code <= 3 ? "partly cloudy"
        : code <= 67 ? "rain"
        : code <= 77 ? "snow"
        : code <= 99 ? "thunderstorm"
        : "cloudy";

    // Format date
    const date = new Intl.DateTimeFormat("en-US", {
      weekday: "short",
      month: "short",
      day: "2-digit",
    }).format(new Date(current.time));

    // Find rain probability
    const hourIndex = data.hourly?.time?.findIndex(
      (time: string) => time === current.time.slice(0, 13) + ":00"
    ) ?? -1;

    const rainChance =
      hourIndex >= 0
        ? data.hourly.precipitation_probability[hourIndex] ?? 0: 0;
        
    return {
      icon,
      date,
      temperature: `${Math.round(current.temperature_2m)}°`,
      feelsLike: `Feels like ${Math.round(current.apparent_temperature)}°`,
      condition,
      stats: [
        {
          value: `${Math.round(current.wind_speed_10m)}km/h`,
          label: "Wind speed",
        },
        {
          value: `${Math.round(rainChance)}%`,
          label: "Chance of rain",
        },
        {
          value: `${Math.round(current.relative_humidity_2m)}%`,
          label: "Humidity",
        },
      ],
    } as const;

  } catch {
    return weatherFallback;
  }
}


// Export weather data
export const weatherSnapshot = await loadWeatherSnapshot();
