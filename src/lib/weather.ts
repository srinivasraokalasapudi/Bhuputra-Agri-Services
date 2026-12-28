import type { WeatherLocationData } from '../types';

export function getWeatherDescription(code: number): string {
  const map: Record<number, string> = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    56: 'Light freezing drizzle',
    57: 'Dense freezing drizzle',
    61: 'Light rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    66: 'Light freezing rain',
    67: 'Heavy freezing rain',
    71: 'Light snow',
    73: 'Moderate snow',
    75: 'Heavy snow',
    80: 'Light rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with hail',
    99: 'Severe thunderstorm',
  };
  return map[code] ?? 'Variable conditions';
}

export async function searchLocations(
  query: string,
): Promise<Array<{ name: string; region: string; country: string; lat: number; lon: number }>> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    trimmed,
  )}&count=6&language=en&format=json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Unable to search locations right now.');
  const data = await res.json();
  if (!Array.isArray(data.results)) return [];
  return data.results.map(
    (item: {
      name: string;
      admin1?: string;
      country?: string;
      latitude: number;
      longitude: number;
    }) => ({
      name: item.name,
      region: item.admin1 || '',
      country: item.country || '',
      lat: item.latitude,
      lon: item.longitude,
    }),
  );
}

export async function fetchLiveWeather(params: {
  name: string;
  region: string;
  country?: string;
  lat: number;
  lon: number;
}): Promise<WeatherLocationData> {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${params.lat}&longitude=${params.lon}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max` +
    `&timezone=auto&forecast_days=7`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('Live weather feed is temporarily unavailable.');
  }
  const data = await res.json();

  const daily = (data.daily?.time || []).map((date: string, i: number) => ({
    date,
    weatherCode: data.daily.weather_code?.[i] ?? 0,
    tempMax: data.daily.temperature_2m_max?.[i] ?? 0,
    tempMin: data.daily.temperature_2m_min?.[i] ?? 0,
    precipitationSum: data.daily.precipitation_sum?.[i] ?? 0,
    precipitationProbability: data.daily.precipitation_probability_max?.[i] ?? 0,
    windSpeedMax: data.daily.wind_speed_10m_max?.[i] ?? 0,
  }));

  return {
    name: params.name,
    region: params.region,
    country: params.country || 'India',
    latitude: data.latitude ?? params.lat,
    longitude: data.longitude ?? params.lon,
    timezone: data.timezone || 'Asia/Kolkata',
    current: {
      temperature: data.current?.temperature_2m ?? 0,
      apparentTemperature: data.current?.apparent_temperature ?? 0,
      humidity: data.current?.relative_humidity_2m ?? 0,
      windSpeed: data.current?.wind_speed_10m ?? 0,
      precipitation: data.current?.precipitation ?? 0,
      weatherCode: data.current?.weather_code ?? 0,
      isDay: (data.current?.is_day ?? 1) === 1,
      time: data.current?.time || new Date().toISOString(),
    },
    daily,
    fetchedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}

export function buildFarmingAdvisories(data: WeatherLocationData): string[] {
  const tips: string[] = [];
  const { current, daily } = data;
  const nextRain = daily.slice(0, 3).reduce((acc, d) => acc + d.precipitationSum, 0);

  if (current.windSpeed >= 20) {
    tips.push(
      `High wind observed (${Math.round(current.windSpeed)} km/h). Postpone foliar spraying and drone sorties until wind speeds settle below 15 km/h to prevent spray drift.`,
    );
  } else {
    tips.push(
      `Wind conditions (${Math.round(current.windSpeed)} km/h) are calm enough for routine morning or late-evening field operations.`,
    );
  }

  if (nextRain >= 10) {
    tips.push(
      `Measurable rainfall forecast over the next 3 days (${nextRain.toFixed(1)} mm total). Consider pausing scheduled irrigation and checking field drainage furrows.`,
    );
  } else {
    tips.push(
      `Dry forecast over the next 3 days (${nextRain.toFixed(1)} mm expected). Maintain scheduled root-zone drip irrigation and moisture-conserving mulch.`,
    );
  }

  if (current.temperature >= 36) {
    tips.push(
      `High heat (${Math.round(current.temperature)}°C). Schedule irrigation during early morning or dusk and monitor young seedlings or shade-net crops for moisture stress.`,
    );
  } else if (current.humidity >= 80) {
    tips.push(
      `Elevated humidity (${Math.round(current.humidity)}%). Scout dense canopies closely for early fungal leaf-spot signs and maintain airflow inside polyhouses.`,
    );
  }

  return tips;
}
