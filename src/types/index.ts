// 気象庁API レスポンス型
export interface JMAForecast {
  publishingOffice: string;
  reportDatetime: string;
  timeSeries: JMATimeSeries[];
  tempAverage?: JMATempData;
  precipAverage?: JMATempData;
}

export interface JMATimeSeries {
  timeDefines: string[];
  areas: JMAArea[];
}

export interface JMAArea {
  area: { name: string; code: string };
  weatherCodes?: string[];
  weathers?: string[];
  winds?: string[];
  waves?: string[];
  pops?: string[];
  temps?: string[];
  tempsMin?: string[];
  tempsMax?: string[];
  reliabilities?: string[];
}

export interface JMATempData {
  areas: { area: { name: string; code: string }; min?: string; max?: string }[];
}

// 警報・注意報
export interface JMAWarning {
  publishingOffice: string;
  reportDatetime: string;
  headlineText: string;
  areas?: JMAWarningArea[];
}

export interface JMAWarningArea {
  areaName: string;
  warnings: { name: string; status: string }[];
}

// 概況
export interface JMAOverview {
  publishingOffice: string;
  reportDatetime: string;
  targetArea: string;
  headlineText: string;
  text: string;
}

// アプリ内部で使う天気データ
export interface WeatherData {
  publishedAt: string;
  overview: string;
  headlineText: string;
  forecasts: DailyForecast[];
  warnings: WarningInfo[];
  hasTyphoonAlert: boolean;
  fetchedAt: string;
}

export interface DailyForecast {
  date: string;
  weatherCode: string;
  weather: string;
  wind: string;
  wave?: string;
  pop: string;
  tempMin?: string;
  tempMax?: string;
}

export interface WarningInfo {
  name: string;
  status: string;
}

// 台風データ (フェーズ2用インターフェース)
export interface TyphoonData {
  id: string;
  name: string;
  nameJa: string;
  currentPosition: { lat: number; lng: number };
  intensity: "TY" | "STS" | "TS" | "TD";
  centralPressure: number;
  maxWindSpeed: number;
  track: TrackPoint[];
  forecast: ForecastPoint[];
  distanceFromIshigaki: number;
  updatedAt: string;
}

export interface TrackPoint {
  time: string;
  lat: number;
  lng: number;
}

export interface ForecastPoint {
  time: string;
  lat: number;
  lng: number;
  probabilityCircleRadius: number;
  intensity: string;
}

// 渡航日程
export interface TravelSchedule {
  id: string;
  email: string;
  startDate: string;
  endDate: string;
  notifyDaysBefore: number;
  createdAt: string;
}

// 通知設定
export interface NotificationSettings {
  email: string;
  startDate: string;
  endDate: string;
  notifyDaysBefore: number;
}

// 台風統計データ
export interface TyphoonStats {
  year: number;
  month: number;
  count: number;
}

export interface MonthlyStats {
  month: number;
  monthName: string;
  averageCount: number;
  probability: number;
}
