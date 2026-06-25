import {
  JMAForecast,
  JMAWarning,
  JMAOverview,
  WeatherData,
  DailyForecast,
  WarningInfo,
} from "@/types";
import { JMA_AREA_CODE, JMA_ENDPOINTS, TYPHOON_WARNING_CODES } from "./constants";
import { withCache } from "@/lib/cache/cache";

async function fetchJMA<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers: { "User-Agent": "IshigakiTyphoonApp/1.0" },
    next: { revalidate: 0 }, // キャッシュはアプリ側で管理
  });
  if (!res.ok) {
    throw new Error(`JMA API error: ${res.status} ${url}`);
  }
  return res.json() as Promise<T>;
}

async function fetchForecast(): Promise<JMAForecast[]> {
  return withCache("jma_forecast", () =>
    fetchJMA<JMAForecast[]>(JMA_ENDPOINTS.forecast(JMA_AREA_CODE))
  );
}

async function fetchWarning(): Promise<JMAWarning> {
  return withCache("jma_warning", () =>
    fetchJMA<JMAWarning>(JMA_ENDPOINTS.warning(JMA_AREA_CODE))
  );
}

async function fetchOverview(): Promise<JMAOverview> {
  return withCache("jma_overview", () =>
    fetchJMA<JMAOverview>(JMA_ENDPOINTS.overview(JMA_AREA_CODE))
  );
}

function parseWarnings(warning: JMAWarning): WarningInfo[] {
  const warnings: WarningInfo[] = [];
  if (!warning.areas) return warnings;

  for (const area of warning.areas) {
    for (const w of area.warnings) {
      if (w.status !== "解除" && w.status !== "") {
        warnings.push({ name: w.name, status: w.status });
      }
    }
  }
  return warnings;
}

function parseDailyForecasts(forecasts: JMAForecast[]): DailyForecast[] {
  // 第2オブジェクト(7日予報)を使う
  const weekly = forecasts[1];
  if (!weekly) return [];

  const weatherSeries = weekly.timeSeries[0];
  const tempSeries = weekly.timeSeries[1];

  const dates = weatherSeries.timeDefines;
  const area = weatherSeries.areas[0];
  const tempArea = tempSeries?.areas[0];

  return dates.map((date, i) => ({
    date,
    weatherCode: area.weatherCodes?.[i] ?? "",
    weather: "",
    wind: "",
    pop: area.pops?.[i] ?? "",
    tempMin: tempArea?.tempsMin?.[i],
    tempMax: tempArea?.tempsMax?.[i],
  }));
}

export async function getWeatherData(): Promise<WeatherData> {
  const [forecasts, warning, overview] = await Promise.all([
    fetchForecast(),
    fetchWarning(),
    fetchOverview(),
  ]);

  const warnings = parseWarnings(warning);
  const hasTyphoonAlert = warnings.some((w) =>
    TYPHOON_WARNING_CODES.has(getWarningCode(w.name))
  ) || overview.headlineText.includes("台風") || warning.headlineText?.includes("台風");

  // 短期予報(3日)をメインで使う
  const shortTerm = forecasts[0];
  const weatherSeries = shortTerm?.timeSeries[0];
  const popSeries = shortTerm?.timeSeries[1];
  const tempSeries = shortTerm?.timeSeries[2];

  const forecasts3day: DailyForecast[] = [];
  if (weatherSeries) {
    const area = weatherSeries.areas[0];
    const popArea = popSeries?.areas[0];
    const tempArea = tempSeries?.areas[0];

    weatherSeries.timeDefines.forEach((date, i) => {
      forecasts3day.push({
        date,
        weatherCode: area.weatherCodes?.[i] ?? "",
        weather: area.weathers?.[i]?.replace(/\s+/g, " ").trim() ?? "",
        wind: area.winds?.[i]?.replace(/\s+/g, " ").trim() ?? "",
        wave: area.waves?.[i]?.replace(/\s+/g, " ").trim(),
        pop: popArea?.pops?.[i] ?? "",
        tempMin: tempArea?.temps?.[i],
        tempMax: tempArea?.temps?.[i + 1],
      });
    });
  }

  return {
    publishedAt: overview.reportDatetime,
    overview: overview.text,
    headlineText: overview.headlineText,
    forecasts: forecasts3day.length > 0 ? forecasts3day : parseDailyForecasts(forecasts),
    warnings,
    hasTyphoonAlert,
    fetchedAt: new Date().toISOString(),
  };
}

// 警報名からコードを逆引き（簡易版）
function getWarningCode(name: string): string {
  const map: Record<string, string> = {
    "暴風警報": "02",
    "暴風雪警報": "22",
    "高潮警報": "33",
  };
  return map[name] ?? "";
}
