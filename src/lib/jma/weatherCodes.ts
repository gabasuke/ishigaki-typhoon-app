export type ThreatLevel = "safe" | "watch" | "danger";

export interface WeatherCodeInfo {
  label: string;
  icon: string;
  category: "sunny" | "cloudy" | "rain" | "thunder" | "other";
}

const CODE_MAP: Record<string, WeatherCodeInfo> = {
  "100": { label: "晴れ", icon: "☀", category: "sunny" },
  "101": { label: "晴れ・一時くもり", icon: "🌤", category: "sunny" },
  "102": { label: "晴れ・一時雨", icon: "🌦", category: "sunny" },
  "103": { label: "晴れ・時々雨", icon: "🌦", category: "sunny" },
  "104": { label: "晴れ・一時雪", icon: "🌨", category: "sunny" },
  "110": { label: "晴れのちくもり", icon: "⛅", category: "sunny" },
  "111": { label: "晴れのち一時くもり", icon: "⛅", category: "sunny" },
  "112": { label: "晴れのち一時雨", icon: "🌦", category: "sunny" },
  "113": { label: "晴れのち雨", icon: "🌦", category: "sunny" },
  "114": { label: "晴れのち雪", icon: "🌨", category: "sunny" },
  "115": { label: "晴れのち雷雨", icon: "⛈", category: "sunny" },
  "200": { label: "くもり", icon: "☁", category: "cloudy" },
  "201": { label: "くもり・一時雨", icon: "🌧", category: "cloudy" },
  "202": { label: "くもり・時々雨", icon: "🌧", category: "cloudy" },
  "203": { label: "くもり・一時雨か雪", icon: "🌨", category: "cloudy" },
  "210": { label: "くもりのち晴れ", icon: "⛅", category: "cloudy" },
  "211": { label: "くもりのち一時晴れ", icon: "⛅", category: "cloudy" },
  "212": { label: "くもりのち雨", icon: "🌧", category: "cloudy" },
  "218": { label: "くもりのち雷雨", icon: "⛈", category: "cloudy" },
  "300": { label: "雨", icon: "🌧", category: "rain" },
  "301": { label: "雨・一時くもり", icon: "🌧", category: "rain" },
  "302": { label: "雨・一時雪", icon: "🌨", category: "rain" },
  "303": { label: "雨・時々雪", icon: "🌨", category: "rain" },
  "308": { label: "大雨", icon: "⛈", category: "rain" },
  "310": { label: "雨のちくもり", icon: "🌦", category: "rain" },
  "311": { label: "雨のち晴れ", icon: "🌦", category: "rain" },
  "313": { label: "雨のち雪", icon: "🌨", category: "rain" },
  "400": { label: "雪", icon: "❄", category: "other" },
  "413": { label: "雪のち雨", icon: "🌨", category: "other" },
  "500": { label: "霧", icon: "🌫", category: "other" },
};

export function getWeatherInfo(code: string): WeatherCodeInfo {
  return (
    CODE_MAP[code] ?? { label: "—", icon: "☁", category: "cloudy" }
  );
}

export function getThreatLevel(hasTyphoonAlert: boolean, warningCount: number): ThreatLevel {
  if (hasTyphoonAlert) return "danger";
  if (warningCount > 0) return "watch";
  return "safe";
}

export const THREAT_CONFIG = {
  safe: {
    label: "平常",
    sublabel: "台風・警報なし",
    color: "#00d47a",
    bgColor: "rgba(0,212,122,0.08)",
    borderColor: "rgba(0,212,122,0.25)",
    animClass: "animate-pulse-safe",
    textClass: "text-alert-safe",
  },
  watch: {
    label: "注意",
    sublabel: "注意報発令中",
    color: "#f59e0b",
    bgColor: "rgba(245,158,11,0.08)",
    borderColor: "rgba(245,158,11,0.3)",
    animClass: "animate-pulse-watch",
    textClass: "text-alert-watch",
  },
  danger: {
    label: "警戒",
    sublabel: "警報発令中",
    color: "#ef4444",
    bgColor: "rgba(239,68,68,0.08)",
    borderColor: "rgba(239,68,68,0.3)",
    animClass: "animate-pulse-danger",
    textClass: "text-alert-danger",
  },
} as const;
