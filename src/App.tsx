import { useState, useEffect } from "react";
import { 
  CloudSun, 
  AlertCircle, 
  Loader2, 
  BrainCircuit, 
  HelpCircle,
  Sparkles
} from "lucide-react";
import { GeocodingResult, WeatherData, PlanningRecommendations as RecommendationsType } from "./types";
import CitySearch from "./components/CitySearch";
import CurrentWeather from "./components/CurrentWeather";
import ForecastWeather from "./components/ForecastWeather";
import PlanningRecommendations from "./components/PlanningRecommendations";
import { motion, AnimatePresence } from "motion/react";

// Default fallback city on very first load
const DEFAULT_CITY: GeocodingResult = {
  id: 2988507,
  name: "Paris",
  latitude: 48.85341,
  longitude: 2.3488,
  country: "France",
  country_code: "FR"
};

export default function App() {
  const [selectedCity, setSelectedCity] = useState<GeocodingResult | null>(null);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [recommendations, setRecommendations] = useState<RecommendationsType | null>(null);
  const [isAiEngine, setIsAiEngine] = useState(false);

  // Loading states
  const [isLoadingWeather, setIsLoadingWeather] = useState(false);
  const [isLoadingRecommendations, setIsLoadingRecommendations] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initialize and load saved city on mount
  useEffect(() => {
    const saved = localStorage.getItem("weather_intelligence_city");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSelectedCity(parsed);
      } catch (e) {
        setSelectedCity(DEFAULT_CITY);
      }
    } else {
      setSelectedCity(DEFAULT_CITY);
    }
  }, []);

  // Fetch weather and planning recommendations whenever the selected city changes
  useEffect(() => {
    if (!selectedCity) return;

    // Save city selection to local storage
    localStorage.setItem("weather_intelligence_city", JSON.stringify(selectedCity));

    const fetchWeatherData = async () => {
      setIsLoadingWeather(true);
      setIsLoadingRecommendations(true);
      setError(null);

      try {
        // Fetch weather data from Open-Meteo API
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${selectedCity.latitude}&longitude=${selectedCity.longitude}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`;
        const weatherRes = await fetch(weatherUrl);
        if (!weatherRes.ok) {
          throw new Error("Could not fetch weather forecast from Open-Meteo.");
        }
        const weatherJson = await weatherRes.json();
        
        const structuredWeather: WeatherData = {
          latitude: weatherJson.latitude,
          longitude: weatherJson.longitude,
          timezone: weatherJson.timezone,
          timezone_abbreviation: weatherJson.timezone_abbreviation,
          current: weatherJson.current,
          daily: weatherJson.daily
        };
        
        setWeatherData(structuredWeather);
        setIsLoadingWeather(false);

        // Fetch AI recommendations from server-side route
        try {
          const recRes = await fetch("/api/recommendations", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              city: selectedCity.name,
              currentTemp: structuredWeather.current.temperature_2m,
              weatherCode: structuredWeather.current.weather_code,
              dailyForecast: structuredWeather.daily
            })
          });

          if (!recRes.ok) {
            throw new Error("Server failed to generate recommendations.");
          }

          const recJson = await recRes.json();
          setRecommendations(recJson.recommendations);
          setIsAiEngine(recJson.isAi);
        } catch (recError) {
          console.error("AI recommendation endpoint error:", recError);
          setError("Weather was loaded, but AI recommendations failed to generate. A rule-based fallback will load.");
        } finally {
          setIsLoadingRecommendations(false);
        }

      } catch (err: any) {
        console.error("Weather fetching chain error:", err);
        setError(err.message || "An error occurred while synchronizing weather data.");
        setIsLoadingWeather(false);
        setIsLoadingRecommendations(false);
      }
    };

    fetchWeatherData();
  }, [selectedCity]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col selection:bg-indigo-950 selection:text-indigo-200" id="app-root">
      {/* Top Navigation Frame */}
      <header className="sticky top-0 z-40 bg-slate-900/80 border-b border-slate-800/80 backdrop-blur-md" id="app-header">
        <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-500/20">
              <CloudSun className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white flex items-center">
                WEATHER<span className="text-indigo-400 font-light ml-1">INTEL</span>
              </h1>
              <p className="text-[9px] text-slate-500 font-bold tracking-widest uppercase font-mono">Dynamic Outfit & Strategic Forecasts</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 bg-slate-950 border border-slate-850 rounded-full px-3.5 py-1 text-xs text-slate-400 font-medium">
            <BrainCircuit className="h-4 w-4 text-indigo-400 animate-pulse" />
            <span className="hidden sm:inline">AI Optimization Powered</span>
          </div>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8" id="app-main">
        {/* Banner Introduction Section */}
        <div className="text-center max-w-3xl mx-auto space-y-3" id="hero-banner">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-xs text-indigo-400 font-semibold">
            <Sparkles className="h-3.5 w-3.5" />
            Personalized Daily Weather Optimization
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Smart Strategic Planning for Daily Comfort
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Discover how the weather maps to your daily style, planned commutes, and outdoor activities. No keys required — powered by public Geocoding and high-fidelity forecast models.
          </p>
        </div>

        {/* Search Bar Frame */}
        <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl" id="search-section">
          <CitySearch onSelectCity={setSelectedCity} isLoading={isLoadingWeather} />
        </section>

        {/* Error/Warning Notifications */}
        <AnimatePresence>
          {error && (
            <motion.div
              id="error-notification"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-red-950/20 border border-red-900/40 rounded-2xl p-4 flex items-start space-x-3 text-red-300 shadow-xl"
            >
              <AlertCircle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
              <div className="flex-grow">
                <h4 className="font-semibold text-sm">System Warning</h4>
                <p className="text-xs text-red-400/80 mt-1 leading-relaxed">{error}</p>
              </div>
              <button 
                className="text-red-400 hover:text-red-300 text-xs font-bold"
                onClick={() => setError(null)}
              >
                Dismiss
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Primary Dashboard Grid */}
        <AnimatePresence mode="wait">
          {isLoadingWeather ? (
            <motion.div
              id="dashboard-loading-skeleton"
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="min-h-[400px] flex flex-col items-center justify-center space-y-4"
            >
              <div className="relative w-12 h-12">
                <div className="absolute inset-0 border-4 border-indigo-900 rounded-full" />
                <div className="absolute inset-0 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
              </div>
              <p className="text-slate-400 text-sm font-medium animate-pulse">Syncing satellite coordinates & metrics...</p>
            </motion.div>
          ) : selectedCity && weatherData ? (
            <motion.div
              id="dashboard-content"
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              {/* Left Column (Main Metrics and 7-day strip) */}
              <div className="lg:col-span-2 space-y-6" id="dashboard-left-column">
                <CurrentWeather city={selectedCity} weather={weatherData} />
                
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
                  <ForecastWeather weather={weatherData} />
                </div>
              </div>

              {/* Right Column (AI Planning Recommendations bento) */}
              <div className="lg:col-span-1" id="dashboard-right-column">
                <div className="sticky top-24 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
                  <PlanningRecommendations 
                    recommendations={recommendations} 
                    isLoading={isLoadingRecommendations} 
                    isAiEngine={isAiEngine}
                  />
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              id="dashboard-empty-state"
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="border border-dashed border-slate-800 bg-slate-900/20 rounded-3xl p-12 text-center text-slate-500 space-y-3"
            >
              <HelpCircle className="h-12 w-12 mx-auto text-slate-600" />
              <h3 className="text-slate-300 font-semibold text-lg">No Location Synced</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Please enter a city name in the geocoding prompt above to pull real-time weather feeds.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Aesthetic Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-6 mt-12 text-center text-xs text-slate-500" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-mono">© 2026 Weather Intelligence. Dynamic calculations live.</p>
          <div className="flex gap-4">
            <span className="hover:text-slate-300 transition-colors cursor-pointer">Open-Meteo API</span>
            <span className="text-slate-800">•</span>
            <span className="hover:text-slate-300 transition-colors cursor-pointer">Gemini Models</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
