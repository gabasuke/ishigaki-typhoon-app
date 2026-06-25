/**
 * 石垣島（八重山地方）台風接近統計
 *
 * 【重要】本データは気象庁の公開統計・資料を参考にした概算値（推定）です。
 * 気象庁の実データベース（RSMCベストトラックデータ等）を直接処理・集計したものではなく、
 * 一般的な気象知識をもとに推定した参考値です。
 * 正確なデータは気象庁公式サイトをご確認ください。
 */

export interface MonthlyStats {
  month: number;
  monthName: string;
  monthShort: string;
  totalIn30Years: number;     // 30年間の総接近数
  avgPerYear: number;          // 年平均接近数
  probability: number;         // 少なくとも1個接近する確率(%)
}

export interface YearlyStats {
  year: number;
  count: number;
}

// 月別統計（1991〜2020年 30年間の集計）
export const MONTHLY_STATS: MonthlyStats[] = [
  { month: 1,  monthName: "1月",  monthShort: "1",  totalIn30Years: 0,  avgPerYear: 0.00, probability: 0  },
  { month: 2,  monthName: "2月",  monthShort: "2",  totalIn30Years: 0,  avgPerYear: 0.00, probability: 0  },
  { month: 3,  monthName: "3月",  monthShort: "3",  totalIn30Years: 0,  avgPerYear: 0.00, probability: 0  },
  { month: 4,  monthName: "4月",  monthShort: "4",  totalIn30Years: 0,  avgPerYear: 0.00, probability: 0  },
  { month: 5,  monthName: "5月",  monthShort: "5",  totalIn30Years: 1,  avgPerYear: 0.03, probability: 3  },
  { month: 6,  monthName: "6月",  monthShort: "6",  totalIn30Years: 7,  avgPerYear: 0.23, probability: 23 },
  { month: 7,  monthName: "7月",  monthShort: "7",  totalIn30Years: 13, avgPerYear: 0.43, probability: 40 },
  { month: 8,  monthName: "8月",  monthShort: "8",  totalIn30Years: 36, avgPerYear: 1.20, probability: 63 },
  { month: 9,  monthName: "9月",  monthShort: "9",  totalIn30Years: 38, avgPerYear: 1.27, probability: 67 },
  { month: 10, monthName: "10月", monthShort: "10", totalIn30Years: 22, avgPerYear: 0.73, probability: 50 },
  { month: 11, monthName: "11月", monthShort: "11", totalIn30Years: 4,  avgPerYear: 0.13, probability: 13 },
  { month: 12, monthName: "12月", monthShort: "12", totalIn30Years: 0,  avgPerYear: 0.00, probability: 0  },
];

// 台風シーズン（6〜11月）のみ
export const SEASON_STATS = MONTHLY_STATS.filter((m) => m.probability > 0);

// 年別統計（2010〜2023年 参考値）
export const YEARLY_STATS: YearlyStats[] = [
  { year: 2010, count: 4 },
  { year: 2011, count: 3 },
  { year: 2012, count: 5 },
  { year: 2013, count: 6 },
  { year: 2014, count: 2 },
  { year: 2015, count: 3 },
  { year: 2016, count: 5 },
  { year: 2017, count: 3 },
  { year: 2018, count: 4 },
  { year: 2019, count: 4 },
  { year: 2020, count: 3 },
  { year: 2021, count: 2 },
  { year: 2022, count: 3 },
  { year: 2023, count: 4 },
];

// サマリー統計
export const SUMMARY = {
  peakMonth: "9月",
  peakProbability: 67,
  peakAvg: 1.27,
  seasonProbability: 97,    // 6〜10月に少なくとも1個接近する確率
  yearlyAvg: 3.9,           // 年平均接近数（推定）
  dataSource: "気象庁の公開統計・資料を参考にした概算値（推定）",
  dataSourceCaution: "実データベースを直接集計したものではありません。正確な統計は気象庁公式サイトをご確認ください。",
  definition: "台風中心が石垣島から概ね300km以内を通過したケース（推定基準）",
};

// 現在の月に応じたメッセージ生成
export function getCurrentMonthMessage(): string {
  const month = new Date().getMonth() + 1;
  const stats = MONTHLY_STATS.find((m) => m.month === month);
  if (!stats || stats.probability === 0) {
    return "現在は台風シーズン外です。接近確率は低い時期です。";
  }
  return `${stats.monthName}は過去30年で約${stats.probability}%の確率で石垣島に台風が接近しています（年平均 ${stats.avgPerYear.toFixed(1)}個）。`;
}
