import { 
  Sun, 
  CloudSun, 
  Cloud, 
  CloudFog, 
  CloudDrizzle, 
  CloudRain, 
  CloudSnow, 
  Snowflake, 
  CloudLightning,
  HelpCircle,
  LucideIcon
} from "lucide-react";

export interface WeatherDetails {
  label: string;
  icon: LucideIcon;
  gradient: string; // Background gradient classes
  border: string;   // Border decoration classes
  accent: string;   // Accent color for highlights
  text: string;     // Text color classes
  badgeBg: string;  // Badge background class
}

export function getWeatherDetails(code: number): WeatherDetails {
  // WMO Weather interpretation codes styled in high-fidelity dark "Professional Polish" themes
  switch (code) {
    case 0:
      return {
        label: "Clear Sky",
        icon: Sun,
        gradient: "from-slate-900 via-slate-900 to-amber-950/40",
        border: "border-slate-800/80 shadow-[0_12px_40px_-12px_rgba(245,158,11,0.06)] bg-slate-900/60",
        accent: "text-amber-400",
        text: "text-slate-100",
        badgeBg: "bg-amber-500/10 text-amber-300 border border-amber-500/20"
      };
    case 1:
    case 2:
      return {
        label: "Partly Cloudy",
        icon: CloudSun,
        gradient: "from-slate-900 via-slate-900 to-indigo-950/30",
        border: "border-slate-800/80 shadow-[0_12px_40px_-12px_rgba(99,102,241,0.06)] bg-slate-900/60",
        accent: "text-indigo-400",
        text: "text-slate-100",
        badgeBg: "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
      };
    case 3:
      return {
        label: "Overcast",
        icon: Cloud,
        gradient: "from-slate-900 via-slate-900 to-slate-800/30",
        border: "border-slate-800/80 shadow-md bg-slate-900/60",
        accent: "text-slate-400",
        text: "text-slate-200",
        badgeBg: "bg-slate-800 text-slate-300 border border-slate-700"
      };
    case 45:
    case 48:
      return {
        label: "Foggy",
        icon: CloudFog,
        gradient: "from-slate-900 via-slate-900 to-zinc-800/30",
        border: "border-slate-800/80 shadow-md bg-slate-900/60",
        accent: "text-zinc-400",
        text: "text-slate-200",
        badgeBg: "bg-zinc-800 text-zinc-300 border border-zinc-700"
      };
    case 51:
    case 53:
    case 55:
      return {
        label: "Drizzle",
        icon: CloudDrizzle,
        gradient: "from-slate-900 via-slate-900 to-blue-950/30",
        border: "border-slate-800/80 shadow-md bg-slate-900/60",
        accent: "text-blue-400",
        text: "text-slate-100",
        badgeBg: "bg-blue-500/10 text-blue-300 border border-blue-500/20"
      };
    case 56:
    case 57:
      return {
        label: "Freezing Drizzle",
        icon: Snowflake,
        gradient: "from-slate-900 via-slate-900 to-cyan-950/30",
        border: "border-slate-800/80 shadow-md bg-slate-900/60",
        accent: "text-cyan-400",
        text: "text-slate-100",
        badgeBg: "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
      };
    case 61:
    case 63:
    case 65:
      return {
        label: "Rain",
        icon: CloudRain,
        gradient: "from-slate-900 via-slate-900 to-indigo-950/50",
        border: "border-slate-800/80 shadow-[0_12px_40px_-12px_rgba(99,102,241,0.08)] bg-slate-900/60",
        accent: "text-indigo-400",
        text: "text-slate-100",
        badgeBg: "bg-indigo-500/15 text-indigo-300 border border-indigo-500/20"
      };
    case 66:
    case 67:
      return {
        label: "Freezing Rain",
        icon: Snowflake,
        gradient: "from-slate-900 via-slate-900 to-cyan-950/40",
        border: "border-slate-800/80 shadow-md bg-slate-900/60",
        accent: "text-cyan-400",
        text: "text-slate-100",
        badgeBg: "bg-cyan-500/15 text-cyan-300 border border-cyan-500/20"
      };
    case 71:
    case 73:
    case 75:
      return {
        label: "Snowfall",
        icon: CloudSnow,
        gradient: "from-slate-900 via-slate-900 to-sky-950/40",
        border: "border-slate-800/80 shadow-[0_12px_40px_-12px_rgba(56,189,248,0.06)] bg-slate-900/60",
        accent: "text-sky-400",
        text: "text-slate-100",
        badgeBg: "bg-sky-500/10 text-sky-300 border border-sky-500/20"
      };
    case 77:
      return {
        label: "Snow Grains",
        icon: Snowflake,
        gradient: "from-slate-900 via-slate-900 to-sky-900/20",
        border: "border-slate-800/80 shadow-md bg-slate-900/60",
        accent: "text-sky-400",
        text: "text-slate-100",
        badgeBg: "bg-sky-500/10 text-sky-300 border border-sky-500/20"
      };
    case 80:
    case 81:
    case 82:
      return {
        label: "Rain Showers",
        icon: CloudRain,
        gradient: "from-slate-900 via-slate-900 to-blue-950/40",
        border: "border-slate-800/80 shadow-[0_12px_40px_-12px_rgba(59,130,246,0.06)] bg-slate-900/60",
        accent: "text-blue-400",
        text: "text-slate-100",
        badgeBg: "bg-blue-500/10 text-blue-300 border border-blue-500/20"
      };
    case 85:
    case 86:
      return {
        label: "Snow Showers",
        icon: CloudSnow,
        gradient: "from-slate-900 via-slate-900 to-teal-950/40",
        border: "border-slate-800/80 shadow-md bg-slate-900/60",
        accent: "text-teal-400",
        text: "text-slate-100",
        badgeBg: "bg-teal-500/10 text-teal-300 border border-teal-500/20"
      };
    case 95:
    case 96:
    case 99:
      return {
        label: "Thunderstorm",
        icon: CloudLightning,
        gradient: "from-slate-900 via-slate-900 to-purple-950/50",
        border: "border-slate-800/80 shadow-[0_12px_40px_-12px_rgba(168,85,247,0.08)] bg-slate-900/60",
        accent: "text-purple-400",
        text: "text-slate-100",
        badgeBg: "bg-purple-500/15 text-purple-300 border border-purple-500/20"
      };
    default:
      return {
        label: "Unknown Weather",
        icon: HelpCircle,
        gradient: "from-slate-900 via-slate-900 to-slate-800/20",
        border: "border-slate-800/80 shadow-md bg-slate-900/60",
        accent: "text-slate-400",
        text: "text-slate-200",
        badgeBg: "bg-slate-800 text-slate-300 border border-slate-700"
      };
  }
}
