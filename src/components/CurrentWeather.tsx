import { MapPin, Calendar, Globe, Compass } from "lucide-react";
import { GeocodingResult, WeatherData } from "../types";
import { getWeatherDetails } from "../utils/weatherHelper";
import { motion } from "motion/react";

interface CurrentWeatherProps {
  city: GeocodingResult;
  weather: WeatherData;
}

export default function CurrentWeather({ city, weather }: CurrentWeatherProps) {
  const current = weather.current;
  const details = getWeatherDetails(current.weather_code);
  const IconComponent = details.icon;

  // Format current date & time
  const formattedDate = new Date(current.time).toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  const formattedTime = new Date(current.time).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  });

  return (
    <motion.div
      id="current-weather-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative overflow-hidden rounded-3xl border ${details.border} bg-gradient-to-br ${details.gradient} p-6 sm:p-8 backdrop-blur-md`}
    >
      {/* Decorative backdrop glow */}
      <div className="absolute top-[-120px] right-[-120px] w-64 h-64 bg-indigo-500/10 rounded-full blur-[100px]" />

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6" id="current-weather-content">
        {/* City Info */}
        <div className="space-y-3">
          <div className="flex items-center space-x-1.5" id="city-meta">
            <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${details.badgeBg}`}>
              {details.label}
            </span>
            <span className="text-xs text-slate-400 flex items-center">
              <Globe className="h-3.5 w-3.5 mr-1 text-slate-500" />
              {weather.timezone_abbreviation || "Local"} Time
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-white flex items-center flex-wrap gap-2" id="city-title">
            <MapPin className="h-6 w-6 text-indigo-400 shrink-0" />
            <span>{city.name}</span>
            {city.admin1 && (
              <span className="text-lg sm:text-2xl text-slate-400 font-normal">, {city.admin1}</span>
            )}
            {city.country && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300 uppercase">
                {city.country_code || city.country}
              </span>
            )}
          </h2>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs text-slate-400" id="city-dates">
            <div className="flex items-center">
              <Calendar className="h-3.5 w-3.5 mr-1 text-slate-500" />
              {formattedDate}
            </div>
            <div className="hidden sm:block text-slate-700">•</div>
            <div>
              Retrieved at <span className="font-mono text-slate-300">{formattedTime}</span>
            </div>
          </div>
        </div>

        {/* Large Weather Display */}
        <div className="flex items-center gap-4 sm:gap-6 shrink-0 self-stretch justify-between md:justify-end" id="weather-display">
          <div className="text-right">
            <div className="text-6xl sm:text-8xl font-bold tracking-tighter text-white flex items-start">
              <span>{Math.round(current.temperature_2m)}</span>
              <span className="text-3xl sm:text-4xl text-indigo-400 font-medium select-none ml-0.5">°</span>
            </div>
            <p className={`text-sm font-medium mt-1 ${details.accent}`}>
              Feels like {Math.round(current.temperature_2m)}°C
            </p>
          </div>

          <div className={`p-4 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg ${details.accent}`} id="weather-icon-wrapper">
            <IconComponent className="h-12 w-12 sm:h-16 sm:w-16" />
          </div>
        </div>
      </div>

      {/* Grid of location metadata coordinates */}
      <div className="mt-8 pt-6 border-t border-slate-800/60 grid grid-cols-2 sm:grid-cols-4 gap-4" id="weather-meta-grid">
        <div className="bg-slate-900/40 border border-slate-800/60 rounded-xl p-3">
          <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold mb-1">Latitude</p>
          <p className="text-sm font-mono font-medium text-slate-300 mt-0.5">{city.latitude.toFixed(4)}°N</p>
        </div>
        <div className="bg-slate-900/40 border border-slate-800/60 rounded-xl p-3">
          <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold mb-1">Longitude</p>
          <p className="text-sm font-mono font-medium text-slate-300 mt-0.5">{city.longitude.toFixed(4)}°E</p>
        </div>
        <div className="bg-slate-900/40 border border-slate-800/60 rounded-xl p-3">
          <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold mb-1">Timezone</p>
          <p className="text-sm font-medium text-slate-300 mt-0.5 truncate max-w-full" title={city.timezone || weather.timezone}>
            {city.timezone || weather.timezone || "N/A"}
          </p>
        </div>
        <div className="bg-slate-900/40 border border-slate-800/60 rounded-xl p-3">
          <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold mb-1">Station Area</p>
          <div className="flex items-center text-sm font-medium text-slate-300 mt-0.5">
            <Compass className="h-3.5 w-3.5 mr-1 text-slate-500" />
            <span>Open-Meteo API</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
