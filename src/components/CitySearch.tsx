import { useState, useEffect, useRef, FormEvent } from "react";
import { Search, MapPin, Loader2, Compass } from "lucide-react";
import { GeocodingResult } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface CitySearchProps {
  onSelectCity: (city: GeocodingResult) => void;
  isLoading: boolean;
}

const PRESET_CITIES: GeocodingResult[] = [
  { id: 2988507, name: "Paris", latitude: 48.85341, longitude: 2.3488, country: "France", country_code: "FR" },
  { id: 5128581, name: "New York", latitude: 40.71427, longitude: -74.00597, country: "United States", country_code: "US" },
  { id: 1850147, name: "Tokyo", latitude: 35.6895, longitude: 139.69171, country: "Japan", country_code: "JP" },
  { id: 2147714, name: "Sydney", latitude: -33.86785, longitude: 151.20732, country: "Australia", country_code: "AU" },
  { id: 360630, name: "Cairo", latitude: 30.06263, longitude: 31.24967, country: "Egypt", country_code: "EG" },
  { id: 3413829, name: "Reykjavík", latitude: 64.13548, longitude: -21.89541, country: "Iceland", country_code: "IS" },
];

export default function CitySearch({ onSelectCity, isLoading }: CitySearchProps) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<GeocodingResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close suggestions dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Fetch suggestions as user types (debounced)
  useEffect(() => {
    if (query.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const response = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5`
        );
        const data = await response.json();
        if (data.results) {
          setSuggestions(data.results);
        } else {
          setSuggestions([]);
        }
      } catch (err) {
        console.error("Geocoding error:", err);
        setSuggestions([]);
      } finally {
        setIsSearching(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (suggestions.length > 0) {
      handleSelect(suggestions[0]);
    } else if (query.trim().length > 0 && !isSearching) {
      fetchDirectCity(query);
    }
  };

  const fetchDirectCity = async (cityName: string) => {
    setIsSearching(true);
    try {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1`
      );
      const data = await response.json();
      if (data.results && data.results.length > 0) {
        handleSelect(data.results[0]);
      }
    } catch (err) {
      console.error("Direct geocoding error:", err);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelect = (city: GeocodingResult) => {
    onSelectCity(city);
    setQuery("");
    setSuggestions([]);
    setShowDropdown(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto" id="city-search-container">
      <form onSubmit={handleSubmit} className="relative z-30" id="search-form">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
            {isSearching || isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin text-indigo-400" />
            ) : (
              <Search className="h-5 w-5 text-slate-400" />
            )}
          </div>
          <input
            id="city-search-input"
            type="text"
            className="block w-full pl-12 pr-4 py-3.5 bg-slate-900 border border-slate-800 rounded-2xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all duration-300 shadow-lg"
            placeholder="Search city (e.g., Paris, Tokyo, New York...)"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowDropdown(true);
            }}
            onFocus={() => setShowDropdown(true)}
          />
        </div>

        {/* Suggestions dropdown */}
        <AnimatePresence>
          {showDropdown && suggestions.length > 0 && (
            <motion.div
              id="suggestions-dropdown"
              ref={dropdownRef}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute w-full mt-2 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-50"
            >
              <div className="py-2">
                <div className="px-4 py-1.5 text-xs font-semibold text-slate-500 tracking-wider uppercase">
                  Matching Locations
                </div>
                {suggestions.map((city) => (
                  <button
                    id={`city-suggestion-${city.id}`}
                    key={city.id}
                    type="button"
                    className="w-full px-4 py-2.5 flex items-center text-left hover:bg-slate-800/60 text-slate-300 transition-colors duration-150 border-b border-slate-800 last:border-0"
                    onClick={() => handleSelect(city)}
                  >
                    <MapPin className="h-4 w-4 mr-3 text-indigo-400 shrink-0" />
                    <div className="flex-1 truncate">
                      <span className="font-medium text-slate-200">{city.name}</span>
                      {city.admin1 && (
                        <span className="text-slate-400 text-sm">, {city.admin1}</span>
                      )}
                      {city.country && (
                        <span className="text-slate-500 text-xs block sm:inline sm:ml-1 font-normal">
                          ({city.country})
                        </span>
                      )}
                    </div>
                    {city.country_code && (
                      <span className="text-xs px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-400 uppercase font-mono font-bold">
                        {city.country_code}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>

      {/* Preset cities pills */}
      <div className="mt-4 flex flex-wrap gap-2 justify-center items-center" id="presets-container">
        <span className="text-xs text-slate-500 flex items-center mr-1">
          <Compass className="h-3.5 w-3.5 mr-1 text-slate-600" />
          Quick explore:
        </span>
        {PRESET_CITIES.map((city) => (
          <button
            id={`preset-city-${city.name.toLowerCase()}`}
            key={city.id}
            type="button"
            className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-750 rounded-full text-xs font-semibold text-slate-400 hover:text-slate-200 transition-all duration-200 shadow-sm"
            onClick={() => handleSelect(city)}
          >
            {city.name}
          </button>
        ))}
      </div>
    </div>
  );
}
