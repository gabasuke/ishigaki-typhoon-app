"use client";

import { motion } from "framer-motion";
import { WeatherData } from "@/types";
import { getWeatherInfo } from "@/lib/jma/weatherCodes";

interface Props {
  data: WeatherData;
}

export default function CurrentWeather({ data }: Props) {
  const today = data.forecasts[0];
  const info = today ? getWeatherInfo(today.weatherCode) : null;

  const publishedDate = new Date(data.publishedAt);
  const timeStr = publishedDate.toLocaleTimeString("ja-JP", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="card-glass card-glow p-5 flex flex-col gap-4 h-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="data-label">現在の天気</span>
        <span
          className="text-xs px-2 py-0.5 rounded-full"
          style={{
            background: "rgba(0,212,200,0.08)",
            color: "var(--c-aqua)",
            border: "1px solid rgba(0,212,200,0.2)",
          }}
        >
          {timeStr} 発表
        </span>
      </div>

      {/* Main weather display */}
      <div className="flex items-center gap-4">
        <div className="text-5xl leading-none">{info?.icon ?? "☁"}</div>
        <div>
          <div
            className="font-display text-2xl tracking-wide"
            style={{ color: "var(--c-text)" }}
          >
            {info?.label ?? "—"}
          </div>
          {today?.weather && (
            <div
              className="text-xs mt-1 leading-relaxed max-w-[220px]"
              style={{ color: "var(--c-muted)" }}
            >
              {today.weather}
            </div>
          )}
        </div>
      </div>

      {/* Data grid */}
      <div className="grid grid-cols-2 gap-3">
        {/* Temperature */}
        {(today?.tempMin || today?.tempMax) && (
          <div
            className="rounded-lg p-3"
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid var(--c-border)",
            }}
          >
            <div className="data-label mb-1">気温</div>
            <div
              className="font-display text-xl"
              style={{ color: "var(--c-aqua)" }}
            >
              {today.tempMax ?? today.tempMin}
              <span className="text-sm ml-0.5">°C</span>
            </div>
          </div>
        )}

        {/* Precipitation probability */}
        {today?.pop && (
          <div
            className="rounded-lg p-3"
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid var(--c-border)",
            }}
          >
            <div className="data-label mb-1">降水確率</div>
            <div
              className="font-display text-xl"
              style={{ color: parseInt(today.pop) > 50 ? "#60a5fa" : "var(--c-text)" }}
            >
              {today.pop}
              <span className="text-sm ml-0.5">%</span>
            </div>
          </div>
        )}

        {/* Wind */}
        {today?.wind && (
          <div
            className="rounded-lg p-3 col-span-2"
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid var(--c-border)",
            }}
          >
            <div className="data-label mb-1">風</div>
            <div className="text-sm" style={{ color: "var(--c-text)" }}>
              {today.wind}
            </div>
          </div>
        )}

        {/* Wave */}
        {today?.wave && (
          <div
            className="rounded-lg p-3 col-span-2"
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid var(--c-border)",
            }}
          >
            <div className="data-label mb-1">波の高さ</div>
            <div className="text-sm" style={{ color: "var(--c-text)" }}>
              {today.wave}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
