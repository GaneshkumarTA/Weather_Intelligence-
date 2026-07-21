export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  country_code?: string;
  admin1?: string; // State or province
  timezone?: string;
}

export interface CurrentWeather {
  time: string;
  temperature_2m: number;
  weather_code: number;
}

export interface DailyForecast {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  weather_code: number[];
}

export interface WeatherData {
  latitude: number;
  longitude: number;
  timezone: string;
  timezone_abbreviation: string;
  current: CurrentWeather;
  daily: DailyForecast;
}

export interface PlanningRecommendations {
  overview: string;
  activities: string[];
  clothing: string[];
  safety: string[];
  weeklyOutlook: string;
}

export interface WeatherTheme {
  icon: string;
  label: string;
  bgGradient: string;
  cardBg: string;
  accentColor: string;
}
