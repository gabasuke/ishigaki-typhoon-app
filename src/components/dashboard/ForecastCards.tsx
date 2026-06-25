"use client";

import { motion } from "framer-motion";
import { DailyForecast } from "@/types";
import { getWeatherInfo } from "@/lib/jma/weatherCodes";

interface Props {
  forecasts: DailyForecast[];
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  const weekdays = ["日", "月", "火", "水", "木", "金", "土"];
  return {
    month: d.getMonth() + 1,
    day: d.getDate(),
    weekday: weekdays[d.getDay()],
  };
}

function getPopColor(pop: string) {
  const n = parseInt(pop);
  if (n >= 70) return "#60a5fa";
  if (n >= 40) return "#93c5fd";
  return "var(--c-muted)";
}

import type { Variants } from "framer-motion";

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, delay: 0.08 + i * 0.09, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

export default function ForecastCards({ forecasts }: Props) {
  if (!forecasts.length) return null;

  return (
    <div>
      <h2 className="data-label mb-3">3日間の天気予報</h2>
      {/* Mobile: horizontal snap scroll / Desktop: 3-column grid */}
      <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0 sm:snap-none">
        {forecasts.slice(0, 3).map((f, i) => {
          const info = getWeatherInfo(f.weatherCode);
          const { month, day, weekday } = formatDate(f.date);
          const isToday = i === 0;

          return (
            <motion.div
              key={f.date}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              className="card-glass p-4 relative flex-shrink-0 snap-start"
              style={{
                borderColor: isToday ? "rgba(0,212,200,0.3)" : "var(--c-border)",
                boxShadow: isToday
                  ? "0 0 0 1px rgba(0,212,200,0.15), 0 4px 16px rgba(0,0,0,0.3)"
                  : "0 4px 16px rgba(0,0,0,0.3)",
                minWidth: "calc(80vw - 2rem)",
                width: "calc(80vw - 2rem)",
              }}
            >
              {isToday && (
                <div
                  className="absolute top-2 right-2 text-xs px-1.5 py-0.5 rounded"
                  style={{
                    background: "rgba(0,212,200,0.1)",
                    color: "var(--c-aqua)",
                    fontSize: "0.6rem",
                    letterSpacing: "0.08em",
                  }}
                >
                  今日
                </div>
              )}

              {/* Date */}
              <div className="mb-3">
                <span className="font-display text-lg" style={{ color: "var(--c-text)" }}>
                  {month}/{day}
                </span>
                <span
                  className="text-xs ml-1.5"
                  style={{
                    color:
                      weekday === "日" ? "#f87171"
                      : weekday === "土" ? "#60a5fa"
                      : "var(--c-muted)",
                  }}
                >
                  ({weekday})
                </span>
              </div>

              {/* Icon + Label */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">{info.icon}</span>
                <span className="text-xs leading-tight" style={{ color: "var(--c-muted)" }}>
                  {info.label}
                </span>
              </div>

              {/* Pop + Temp */}
              <div className="flex items-center justify-between mt-auto">
                <div>
                  <div className="data-label">降水確率</div>
                  <div className="font-display text-lg" style={{ color: getPopColor(f.pop) }}>
                    {f.pop || "—"}
                    {f.pop && "%"}
                  </div>
                </div>
                {(f.tempMin || f.tempMax) && (
                  <div className="text-right">
                    <div className="data-label">気温</div>
                    <div className="font-display text-base" style={{ color: "var(--c-text)" }}>
                      {f.tempMax ?? f.tempMin}°
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
