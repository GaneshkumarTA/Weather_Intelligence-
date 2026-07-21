import { WeatherData } from "../types";
import { getWeatherDetails } from "../utils/weatherHelper";
import { motion } from "motion/react";
import { TrendingUp, CalendarDays } from "lucide-react";

interface ForecastWeatherProps {
  weather: WeatherData;
}

export default function ForecastWeather({ weather }: ForecastWeatherProps) {
  const daily = weather.daily;

  const renderCard = (index: number) => {
    const rawDate = daily.time[index];
    const maxTemp = Math.round(daily.temperature_2m_max[index]);
    const minTemp = Math.round(daily.temperature_2m_min[index]);
    const code = daily.weather_code[index];
    const details = getWeatherDetails(code);
    const IconComponent = details.icon;

    // Parse date
    const dateObj = new Date(rawDate + "T00:00:00"); // Avoid timezone shift
    const dayName = dateObj.toLocaleDateString("en-US", { weekday: "short" });
    const dayNum = dateObj.toLocaleDateString("en-US", { day: "numeric" });
    const monthName = dateObj.toLocaleDateString("en-US", { month: "short" });

    const isToday = index === 0;

    return (
      <motion.div
        id={`forecast-card-${index}`}
        key={rawDate}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        className={`relative overflow-hidden rounded-2xl border ${
          isToday 
            ? "border-indigo-500/60 bg-indigo-500/10 shadow-lg ring-1 ring-indigo-500/20" 
            : "border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/70 shadow-sm"
        } p-4 text-center transition-all duration-300 flex flex-col justify-between`}
      >
        {isToday && (
          <span className="absolute top-2 right-2 bg-indigo-600 text-white text-[9px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded border border-indigo-500 shadow-sm">
            Today
          </span>
        )}

        {/* Date block */}
        <div>
          <p className={`text-xs font-semibold uppercase tracking-wider ${isToday ? "text-indigo-400" : "text-slate-500"}`}>
            {dayName}
          </p>
          <p className="text-base font-bold text-white mt-0.5">
            {monthName} {dayNum}
          </p>
        </div>

        {/* Weather Icon and Tag */}
        <div className="my-4 flex flex-col items-center">
          <div className={`p-3 rounded-xl bg-slate-800/60 border border-slate-700 ${details.accent} mb-2`}>
            <IconComponent className="h-6 w-6" />
          </div>
          <span className="text-xs text-slate-300 font-semibold truncate max-w-full block px-1" title={details.label}>
            {details.label}
          </span>
        </div>

        {/* Temp Span */}
        <div className="space-y-2 mt-auto">
          <div className="flex justify-between items-center text-xs px-1">
            <span className="text-slate-400 font-medium font-mono">{minTemp}°</span>
            <span className="text-slate-600 font-medium font-mono">/</span>
            <span className="text-white font-bold font-mono">{maxTemp}°</span>
          </div>

          {/* Simple range bar */}
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden relative">
            <div 
              className="absolute h-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-300" 
              style={{
                left: "15%",
                right: "15%",
              }}
            />
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="space-y-4" id="forecast-section">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3" id="forecast-header">
        <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center">
          <CalendarDays className="h-5 w-5 mr-2 text-indigo-400" />
          7-Day Forecast
        </h3>
        <span className="text-xs text-indigo-400 flex items-center">
          <TrendingUp className="h-3.5 w-3.5 mr-1 text-indigo-500" />
          Temp Trend (Min/Max)
        </span>
      </div>

      <div 
        className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3" 
        id="forecast-grid"
      >
        {daily.time.map((_, index) => renderCard(index))}
      </div>
    </div>
  );
}
