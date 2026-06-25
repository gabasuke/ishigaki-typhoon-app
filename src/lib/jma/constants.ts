// 気象庁公式サイトで確認済み: 八重山地方（石垣島地方気象台管轄）
export const JMA_AREA_CODE = "474000";

export const JMA_BASE_URL = "https://www.jma.go.jp/bosai";

export const JMA_ENDPOINTS = {
  forecast: (code: string) =>
    `${JMA_BASE_URL}/forecast/data/forecast/${code}.json`,
  warning: (code: string) =>
    `${JMA_BASE_URL}/warning/data/warning/${code}.json`,
  overview: (code: string) =>
    `${JMA_BASE_URL}/forecast/data/overview_forecast/${code}.json`,
} as const;

// 警報コードと名前のマッピング
export const WARNING_CODE_MAP: Record<string, string> = {
  "02": "暴風警報",
  "03": "高波警報",
  "04": "大雨警報",
  "05": "洪水警報",
  "06": "大雪警報",
  "10": "風雪注意報",
  "11": "雷注意報",
  "12": "乾燥注意報",
  "13": "濃霧注意報",
  "14": "波浪注意報",
  "15": "高潮注意報",
  "16": "大雨注意報",
  "17": "洪水注意報",
  "18": "大雪注意報",
  "19": "着雪注意報",
  "20": "着氷注意報",
  "21": "融雪注意報",
  "22": "暴風雪警報",
  "33": "高潮警報",
};

// 台風関連の警報コード
export const TYPHOON_WARNING_CODES = new Set(["02", "22", "33"]);
