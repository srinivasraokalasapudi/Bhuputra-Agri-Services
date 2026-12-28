import { useState, type FormEvent } from 'react';
import {
  CloudSun,
  Droplets,
  Wind,
  CloudRain,
  Search,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';
import type { WeatherLocationData } from '../types';
import { PRESET_LOCATIONS } from '../lib/data';
import {
  buildFarmingAdvisories,
  fetchLiveWeather,
  getWeatherDescription,
  searchLocations,
} from '../lib/weather';
import { Reveal } from '../components/Reveal';

interface WeatherPageProps {
  weather: WeatherLocationData | null;
  weatherError: string | null;
  loading: boolean;
  onUpdateWeather: (data: WeatherLocationData) => void;
  onSetError: (err: string | null) => void;
  onSetLoading: (val: boolean) => void;
}

export function WeatherPage({
  weather,
  weatherError,
  loading,
  onUpdateWeather,
  onSetError,
  onSetLoading,
}: WeatherPageProps) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<
    Array<{ name: string; region: string; country: string; lat: number; lon: number }>
  >([]);
  const [searching, setSearching] = useState(false);

  const loadLocation = async (loc: {
    name: string;
    region: string;
    country?: string;
    lat: number;
    lon: number;
  }) => {
    onSetLoading(true);
    onSetError(null);
    setSuggestions([]);
    try {
      const data = await fetchLiveWeather(loc);
      onUpdateWeather(data);
    } catch (err) {
      onSetError(
        err instanceof Error
          ? err.message
          : 'Unable to fetch live weather right now. Check your connection.',
      );
    } finally {
      onSetLoading(false);
    }
  };

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    if (query.trim().length < 2) return;
    setSearching(true);
    onSetError(null);
    try {
      const results = await searchLocations(query);
      if (results.length === 0) {
        onSetError(`No location found matching "${query.trim()}". Try a nearby district or city.`);
      }
      setSuggestions(results);
    } catch {
      onSetError('Location search service is temporarily unavailable.');
    } finally {
      setSearching(false);
    }
  };

  const advisories = weather ? buildFarmingAdvisories(weather) : [];

  return (
    <div className="page-enter">
      <section className="border-b border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
              Weather Updates · Live Feed via Open-Meteo
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-neutral-950">
              Location-based agricultural weather dashboard.
            </h1>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Live temperature, humidity, wind speed, rainfall forecasts, and 7-day projections
              fetched directly from Open-Meteo. No fabricated or placeholder readings are displayed.
            </p>
          </div>

          <form onSubmit={handleSearch} className="max-w-xl flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 stroke-[1.75] text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search city, town, or village (e.g. Guntur, Warangal, Nashik)"
                className="w-full pl-10 pr-4 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-neutral-950"
              />
            </div>
            <button
              type="submit"
              disabled={searching}
              className="px-5 py-2.5 text-sm font-medium bg-neutral-950 text-white hover:bg-neutral-800 transition-colors disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              {searching ? 'Searching...' : 'Search Location'}
            </button>
          </form>

          {suggestions.length > 0 && (
            <div className="max-w-xl border border-neutral-200 divide-y divide-neutral-100 bg-white">
              {suggestions.map((loc) => (
                <button
                  key={`${loc.lat}-${loc.lon}`}
                  type="button"
                  onClick={() => loadLocation(loc)}
                  className="w-full px-4 py-3 text-left hover:bg-neutral-50 flex items-center justify-between gap-3 text-sm"
                >
                  <span className="font-medium text-neutral-950">
                    {loc.name}
                    {loc.region ? `, ${loc.region}` : ''}
                  </span>
                  <span className="text-xs text-neutral-500">{loc.country}</span>
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs text-neutral-500 mr-1">Quick locations:</span>
            {PRESET_LOCATIONS.map((loc) => (
              <button
                key={loc.name}
                type="button"
                onClick={() => loadLocation(loc)}
                className="px-3 py-1.5 text-xs border border-neutral-300 text-neutral-700 hover:border-neutral-950 hover:text-neutral-950 transition-colors"
              >
                {loc.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
          {weatherError && (
            <div className="border border-neutral-950 bg-white p-5 flex items-start gap-3 text-sm text-neutral-900">
              <AlertCircle className="w-5 h-5 stroke-[1.5] shrink-0 mt-0.5" />
              <p>{weatherError}</p>
            </div>
          )}

          {loading ? (
            <div className="bg-white border border-neutral-200 p-12 text-center text-sm text-neutral-600 flex items-center justify-center gap-2.5">
              <RefreshCw className="w-4 h-4 stroke-[1.75] animate-spin" />
              <span>Fetching live meteorological data from Open-Meteo...</span>
            </div>
          ) : weather ? (
            <>
              <Reveal>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  <div className="lg:col-span-5 bg-neutral-950 text-white p-8 flex flex-col justify-between gap-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-neutral-400">
                          {weather.name}
                          {weather.region ? `, ${weather.region}` : ''} · {weather.country}
                        </p>
                        <p className="font-mono text-6xl font-normal tracking-tight tabular-nums mt-3">
                          {Math.round(weather.current.temperature)}°C
                        </p>
                        <p className="text-sm text-neutral-300 mt-2">
                          {getWeatherDescription(weather.current.weatherCode)}
                        </p>
                        <p className="text-xs text-neutral-400 mt-1 tabular-nums">
                          Feels like {Math.round(weather.current.apparentTemperature)}°C
                        </p>
                      </div>
                      <CloudSun className="w-12 h-12 stroke-[1.25] text-neutral-300 shrink-0" />
                    </div>
                    <div className="pt-4 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400">
                      <span>Live data source: Open-Meteo</span>
                      <span className="tabular-nums">Updated {weather.fetchedAt}</span>
                    </div>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-px bg-neutral-200 border border-neutral-200">
                    <div className="bg-white p-6 flex flex-col justify-between gap-4">
                      <Droplets className="w-5 h-5 stroke-[1.5] text-neutral-950" />
                      <div>
                        <p className="text-xs text-neutral-500">Relative Humidity</p>
                        <p className="font-mono text-3xl text-neutral-950 tabular-nums mt-1">
                          {Math.round(weather.current.humidity)}%
                        </p>
                      </div>
                    </div>
                    <div className="bg-white p-6 flex flex-col justify-between gap-4">
                      <Wind className="w-5 h-5 stroke-[1.5] text-neutral-950" />
                      <div>
                        <p className="text-xs text-neutral-500">Wind Speed</p>
                        <p className="font-mono text-3xl text-neutral-950 tabular-nums mt-1">
                          {Math.round(weather.current.windSpeed)}{' '}
                          <span className="text-sm text-neutral-500">km/h</span>
                        </p>
                      </div>
                    </div>
                    <div className="bg-white p-6 flex flex-col justify-between gap-4">
                      <CloudRain className="w-5 h-5 stroke-[1.5] text-neutral-950" />
                      <div>
                        <p className="text-xs text-neutral-500">Current Precipitation</p>
                        <p className="font-mono text-3xl text-neutral-950 tabular-nums mt-1">
                          {weather.current.precipitation.toFixed(1)}{' '}
                          <span className="text-sm text-neutral-500">mm</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Farming Weather Alerts */}
              <Reveal delay={1}>
                <div className="bg-white border border-neutral-200 p-6 sm:p-8 space-y-4">
                  <div className="border-b border-neutral-200 pb-3">
                    <h2 className="font-serif text-xl font-medium text-neutral-950">
                      Farming-Related Weather Advisories
                    </h2>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      Derived automatically from the live wind, heat, humidity, and 3-day rainfall readings above.
                    </p>
                  </div>
                  <ul className="space-y-3 text-sm text-neutral-800">
                    {advisories.map((tip) => (
                      <li key={tip} className="border-b border-neutral-100 pb-3 last:border-b-0 last:pb-0">
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* 7-Day Forecast Table */}
              <Reveal delay={2}>
                <div className="bg-white border border-neutral-200 overflow-hidden">
                  <div className="p-6 border-b border-neutral-200 flex items-center justify-between gap-4">
                    <h2 className="font-serif text-xl font-medium text-neutral-950">
                      Seven-Day Forecast
                    </h2>
                    <span className="text-xs font-mono text-neutral-500 tabular-nums">
                      {weather.latitude.toFixed(2)}°N, {weather.longitude.toFixed(2)}°E
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm min-w-[640px]">
                      <thead className="bg-neutral-50 border-b border-neutral-200 text-xs text-neutral-600 uppercase tracking-wider">
                        <tr>
                          <th className="py-3 px-6 font-medium">Date</th>
                          <th className="py-3 px-6 font-medium">Condition</th>
                          <th className="py-3 px-6 font-medium text-right">Low / High</th>
                          <th className="py-3 px-6 font-medium text-right">Rain Chance</th>
                          <th className="py-3 px-6 font-medium text-right">Rain Total</th>
                          <th className="py-3 px-6 font-medium text-right">Max Wind</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-200">
                        {weather.daily.map((day) => {
                          const formatted = new Date(day.date + 'T00:00:00').toLocaleDateString(
                            'en-IN',
                            { weekday: 'short', month: 'short', day: 'numeric' },
                          );
                          return (
                            <tr key={day.date} className="hover:bg-neutral-50">
                              <td className="py-3.5 px-6 font-medium text-neutral-950 whitespace-nowrap">
                                {formatted}
                              </td>
                              <td className="py-3.5 px-6 text-neutral-700">
                                {getWeatherDescription(day.weatherCode)}
                              </td>
                              <td className="py-3.5 px-6 text-right font-mono tabular-nums text-neutral-900">
                                {Math.round(day.tempMin)}° / {Math.round(day.tempMax)}°C
                              </td>
                              <td className="py-3.5 px-6 text-right font-mono tabular-nums text-neutral-700">
                                {day.precipitationProbability}%
                              </td>
                              <td className="py-3.5 px-6 text-right font-mono tabular-nums text-neutral-700">
                                {day.precipitationSum.toFixed(1)} mm
                              </td>
                              <td className="py-3.5 px-6 text-right font-mono tabular-nums text-neutral-700">
                                {Math.round(day.windSpeedMax)} km/h
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </Reveal>
            </>
          ) : (
            <div className="bg-white border border-neutral-200 p-10 text-center space-y-3">
              <p className="font-serif text-xl text-neutral-950">No weather data loaded yet.</p>
              <p className="text-sm text-neutral-600">
                Choose a quick location or search above to fetch live Open-Meteo forecasts.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
