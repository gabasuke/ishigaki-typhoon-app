import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowLeft, TrendingUp, Calendar, Wind, Info } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  MONTHLY_STATS,
  SEASON_STATS,
  YEARLY_STATS,
  SUMMARY,
  getCurrentMonthMessage,
} from "@/lib/statistics/data";

// Recharts は SSR 非対応のため dynamic import
const MonthlyBarChart = dynamic(
  () => import("@/components/charts/MonthlyBarChart"),
  { ssr: false, loading: () => <ChartSkeleton height={240} /> }
);
const YearlyTrendChart = dynamic(
  () => import("@/components/charts/YearlyTrendChart"),
  { ssr: false, loading: () => <ChartSkeleton height={200} /> }
);
const ProbabilityGauge = dynamic(
  () => import("@/components/charts/ProbabilityGauge"),
  { ssr: false, loading: () => <div className="w-24 h-24" /> }
);

function ChartSkeleton({ height }: { height: number }) {
  return (
    <div
      className="w-full animate-pulse rounded-lg"
      style={{ height, background: "rgba(255,255,255,0.03)" }}
    />
  );
}

const currentMonth = new Date().getMonth() + 1;
const currentMonthMessage = getCurrentMonthMessage();

export const metadata = {
  title: "台風統計 | 石垣島台風情報",
  description: "石垣島・八重山地方への台風接近統計（1991〜2020年）",
};

export default function StatisticsPage() {
  const peakStats = SEASON_STATS.find((m) => m.month === 9)!;
  const augustStats = SEASON_STATS.find((m) => m.month === 8)!;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6 page-enter">
          {/* Page header */}
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid var(--c-border)",
                  color: "var(--c-muted)",
                }}
              >
                <ArrowLeft size={12} strokeWidth={2} />
                ダッシュボードへ
              </Link>
              <div>
                <h2 className="font-display text-xl tracking-widest" style={{ color: "var(--c-text)" }}>
                  台風接近統計
                </h2>
                <p className="text-xs mt-0.5" style={{ color: "var(--c-muted)" }}>
                  石垣島（八重山地方）気象庁公開資料を参考にした概算値（推定）
                </p>
              </div>
            </div>
          </div>

          {/* 現在の月メッセージ */}
          <div
            className="card-glass p-4 flex items-start gap-3"
            style={{ borderColor: "rgba(0,212,200,0.2)" }}
          >
            <Calendar size={16} color="var(--c-aqua)" strokeWidth={1.8} className="mt-0.5 flex-shrink-0" />
            <div>
              <span className="text-xs" style={{ color: "var(--c-muted)" }}>
                今月（{currentMonth}月）の傾向 —{" "}
              </span>
              <span className="text-xs" style={{ color: "var(--c-text)" }}>
                {currentMonthMessage}
              </span>
            </div>
          </div>

          {/* サマリーカード */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              {
                label: "年間接近数（平均）",
                value: SUMMARY.yearlyAvg.toFixed(1),
                unit: "個/年",
                icon: Wind,
                color: "var(--c-aqua)",
              },
              {
                label: "最多接近月",
                value: SUMMARY.peakMonth,
                unit: `確率 ${SUMMARY.peakProbability}%`,
                icon: TrendingUp,
                color: "#ef4444",
              },
              {
                label: "8月の接近確率",
                value: `${augustStats.probability}%`,
                unit: `平均 ${augustStats.avgPerYear.toFixed(1)}個`,
                icon: Calendar,
                color: "#f97316",
              },
              {
                label: "台風シーズン接近確率",
                value: `${SUMMARY.seasonProbability}%`,
                unit: "6〜10月に1個以上",
                icon: Wind,
                color: "#f59e0b",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="card-glass p-4"
                style={{ borderColor: `${item.color}30` }}
              >
                <div className="flex items-center gap-1.5 mb-2">
                  <item.icon size={13} color={item.color} strokeWidth={1.8} />
                  <span className="data-label text-xs">{item.label}</span>
                </div>
                <div className="font-display text-2xl leading-none mb-1" style={{ color: item.color }}>
                  {item.value}
                </div>
                <div className="text-xs" style={{ color: "var(--c-muted)" }}>
                  {item.unit}
                </div>
              </div>
            ))}
          </div>

          {/* 月別接近確率チャート */}
          <div className="card-glass p-5">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <div>
                <div className="font-display text-base tracking-wide" style={{ color: "var(--c-text)" }}>
                  月別 台風接近確率
                </div>
                <div className="text-xs mt-0.5" style={{ color: "var(--c-muted)" }}>
                  少なくとも1個の台風が接近する確率（1991〜2020年）
                </div>
              </div>
              {/* 凡例 */}
              <div className="flex items-center gap-3 text-xs" style={{ color: "var(--c-muted)" }}>
                {[
                  { color: "#ef4444", label: "60%以上" },
                  { color: "#f97316", label: "40〜59%" },
                  { color: "#f59e0b", label: "20〜39%" },
                  { color: "#567a96", label: "20%未満" },
                ].map((l) => (
                  <div key={l.label} className="flex items-center gap-1">
                    <div className="w-2.5 h-2.5 rounded-sm" style={{ background: l.color }} />
                    {l.label}
                  </div>
                ))}
              </div>
            </div>
            <MonthlyBarChart data={MONTHLY_STATS} currentMonth={currentMonth} />
            <div className="mt-2 text-xs" style={{ color: "var(--c-muted)" }}>
              ※ ハイライトは現在の月（{currentMonth}月）
            </div>
          </div>

          {/* 月別詳細テーブル + ゲージ */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* 詳細テーブル */}
            <div className="card-glass p-5">
              <div className="font-display text-base tracking-wide mb-4" style={{ color: "var(--c-text)" }}>
                月別詳細データ（台風シーズン）
              </div>
              <div className="space-y-1">
                {/* Header */}
                <div
                  className="grid grid-cols-4 text-xs pb-2"
                  style={{
                    color: "var(--c-muted)",
                    borderBottom: "1px solid var(--c-border)",
                  }}
                >
                  <span>月</span>
                  <span className="text-right">接近確率</span>
                  <span className="text-right">年平均</span>
                  <span className="text-right">30年合計</span>
                </div>
                {SEASON_STATS.map((m) => {
                  const isCurrentMonth = m.month === currentMonth;
                  const barWidth = (m.probability / 70) * 100;
                  return (
                    <div
                      key={m.month}
                      className="grid grid-cols-4 text-xs py-2 rounded items-center"
                      style={{
                        color: isCurrentMonth ? "var(--c-text)" : "var(--c-muted)",
                        background: isCurrentMonth ? "rgba(0,212,200,0.05)" : "transparent",
                        paddingLeft: isCurrentMonth ? "6px" : "0",
                        paddingRight: isCurrentMonth ? "6px" : "0",
                      }}
                    >
                      <div className="flex items-center gap-1.5">
                        {isCurrentMonth && (
                          <div
                            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ background: "var(--c-aqua)" }}
                          />
                        )}
                        <span className="font-display text-sm">{m.monthName}</span>
                      </div>
                      <div className="text-right">
                        <span
                          className="font-display"
                          style={{
                            color:
                              m.probability >= 60 ? "#ef4444" :
                              m.probability >= 40 ? "#f97316" :
                              m.probability >= 20 ? "#f59e0b" :
                              "var(--c-muted)",
                          }}
                        >
                          {m.probability}%
                        </span>
                        {/* プログレスバー */}
                        <div
                          className="mt-0.5 rounded-full overflow-hidden"
                          style={{ height: "2px", background: "rgba(255,255,255,0.05)" }}
                        >
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${barWidth}%`,
                              background:
                                m.probability >= 60 ? "#ef4444" :
                                m.probability >= 40 ? "#f97316" :
                                m.probability >= 20 ? "#f59e0b" : "#567a96",
                            }}
                          />
                        </div>
                      </div>
                      <div className="text-right">
                        {m.avgPerYear.toFixed(2)}個
                      </div>
                      <div className="text-right">
                        {m.totalIn30Years}個
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ゲージカード */}
            <div className="card-glass p-5">
              <div className="font-display text-base tracking-wide mb-4" style={{ color: "var(--c-text)" }}>
                主要月の接近確率
              </div>
              <div className="grid grid-cols-2 gap-6 justify-items-center">
                <ProbabilityGauge
                  value={peakStats.probability}
                  label="9月（最多）"
                  sublabel={`年平均 ${peakStats.avgPerYear.toFixed(1)}個`}
                  color="#ef4444"
                />
                <ProbabilityGauge
                  value={augustStats.probability}
                  label="8月"
                  sublabel={`年平均 ${augustStats.avgPerYear.toFixed(1)}個`}
                  color="#f97316"
                />
                <ProbabilityGauge
                  value={MONTHLY_STATS.find(m => m.month === 10)!.probability}
                  label="10月"
                  sublabel={`年平均 ${MONTHLY_STATS.find(m => m.month === 10)!.avgPerYear.toFixed(1)}個`}
                  color="#f59e0b"
                />
                <ProbabilityGauge
                  value={MONTHLY_STATS.find(m => m.month === 7)!.probability}
                  label="7月"
                  sublabel={`年平均 ${MONTHLY_STATS.find(m => m.month === 7)!.avgPerYear.toFixed(1)}個`}
                  color="#f59e0b"
                />
              </div>
            </div>
          </div>

          {/* 年別推移チャート */}
          <div className="card-glass p-5">
            <div className="mb-4">
              <div className="font-display text-base tracking-wide" style={{ color: "var(--c-text)" }}>
                年別 台風接近数の推移
              </div>
              <div className="text-xs mt-0.5" style={{ color: "var(--c-muted)" }}>
                2010〜2023年 / 概算値（推定）— 石垣島から概ね300km以内を通過した台風数
              </div>
            </div>
            <YearlyTrendChart data={YEARLY_STATS} avgPerYear={SUMMARY.yearlyAvg} />
          </div>

          {/* 出典・注記 */}
          <div
            className="card-glass p-4 flex items-start gap-2"
            style={{ borderColor: "rgba(245,158,11,0.25)" }}
          >
            <Info size={14} color="#f59e0b" strokeWidth={1.8} className="mt-0.5 flex-shrink-0" />
            <div className="text-xs leading-relaxed space-y-1.5" style={{ color: "var(--c-muted)" }}>
              <p>
                <span style={{ color: "#f59e0b" }}>【重要】データについて：</span>
                {" "}本ページの統計数値は、{SUMMARY.dataSource}です。
              </p>
              <p>{SUMMARY.dataSourceCaution}</p>
              <p>
                <span style={{ color: "var(--c-aqua)" }}>集計基準（推定）：</span>
                {" "}{SUMMARY.definition}
              </p>
              <p>
                正確な台風統計データは
                <a
                  href="https://www.jma.go.jp/jma/kishou/books/typhoon/typhoon.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:opacity-80 mx-1"
                  style={{ color: "var(--c-aqua)" }}
                >
                  気象庁 台風統計資料
                </a>
                および
                <a
                  href="https://www.jma.go.jp/jma/jma-eng/jma-center/rsmc-hp-pub-eg/besttrack.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:opacity-80 mx-1"
                  style={{ color: "var(--c-aqua)" }}
                >
                  RSMC ベストトラックデータ
                </a>
                をご参照ください。
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
