"use client";

import { motion } from "framer-motion";
import { TyphoonData } from "@/types";
import { Wind, Gauge, Navigation, Clock, ExternalLink, Info } from "lucide-react";

interface Props {
  typhoons: TyphoonData[];
}

const INTENSITY_LABEL: Record<string, { ja: string; color: string }> = {
  TY:  { ja: "台風（強）",       color: "#ef4444" },
  STS: { ja: "台風（非常に強い）", color: "#f97316" },
  TS:  { ja: "台風",             color: "#f59e0b" },
  TD:  { ja: "熱帯低気圧",       color: "#84cc16" },
};

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("ja-JP", { month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

export default function TyphoonInfoPanel({ typhoons }: Props) {
  if (typhoons.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-glass p-6 text-center"
      >
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
          style={{
            background: "rgba(0,212,122,0.1)",
            border: "1px solid rgba(0,212,122,0.25)",
          }}
        >
          <Wind size={22} color="#00d47a" strokeWidth={1.5} />
        </div>
        <div className="font-display text-base tracking-wide mb-1" style={{ color: "#00d47a" }}>
          現在、台風は発生していません
        </div>
        <p className="text-xs" style={{ color: "var(--c-muted)" }}>
          台風シーズン（6〜10月）は定期的にご確認ください
        </p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-4">
      {typhoons.map((typhoon, i) => {
        const intensity = INTENSITY_LABEL[typhoon.intensity] ?? { ja: typhoon.intensity, color: "#f59e0b" };
        return (
          <motion.div
            key={typhoon.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="card-glass overflow-hidden"
            style={{
              borderColor: `${intensity.color}40`,
              boxShadow: `0 0 24px ${intensity.color}15, 0 4px 16px rgba(0,0,0,0.4)`,
            }}
          >
            {/* Header bar */}
            <div
              className="px-4 py-3 flex items-center justify-between"
              style={{
                background: `linear-gradient(90deg, ${intensity.color}18, transparent)`,
                borderBottom: `1px solid ${intensity.color}30`,
              }}
            >
              <div>
                <div className="font-display text-lg tracking-widest" style={{ color: intensity.color }}>
                  {typhoon.nameJa}
                </div>
                <div className="text-xs mt-0.5" style={{ color: "var(--c-muted)" }}>
                  {typhoon.name} / {typhoon.id}
                </div>
              </div>
              <div
                className="px-2.5 py-1 rounded-lg text-xs font-display tracking-wider"
                style={{
                  background: `${intensity.color}18`,
                  color: intensity.color,
                  border: `1px solid ${intensity.color}40`,
                }}
              >
                {intensity.ja}
              </div>
            </div>

            {/* Data grid */}
            <div className="p-4 grid grid-cols-2 gap-3">
              <div
                className="rounded-lg p-3 flex items-start gap-2"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--c-border)" }}
              >
                <Gauge size={14} color="var(--c-muted)" strokeWidth={1.8} className="mt-0.5 flex-shrink-0" />
                <div>
                  <div className="data-label mb-0.5">中心気圧</div>
                  <div className="font-display text-lg" style={{ color: "var(--c-text)" }}>
                    {typhoon.centralPressure}
                    <span className="text-xs ml-0.5" style={{ color: "var(--c-muted)" }}>hPa</span>
                  </div>
                </div>
              </div>

              <div
                className="rounded-lg p-3 flex items-start gap-2"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--c-border)" }}
              >
                <Wind size={14} color="var(--c-muted)" strokeWidth={1.8} className="mt-0.5 flex-shrink-0" />
                <div>
                  <div className="data-label mb-0.5">最大風速</div>
                  <div className="font-display text-lg" style={{ color: "var(--c-text)" }}>
                    {typhoon.maxWindSpeed}
                    <span className="text-xs ml-0.5" style={{ color: "var(--c-muted)" }}>m/s</span>
                  </div>
                </div>
              </div>

              <div
                className="rounded-lg p-3 col-span-2 flex items-start gap-2"
                style={{
                  background: `${intensity.color}08`,
                  border: `1px solid ${intensity.color}30`,
                }}
              >
                <Navigation size={14} color={intensity.color} strokeWidth={1.8} className="mt-0.5 flex-shrink-0" />
                <div>
                  <div className="data-label mb-0.5">石垣島までの距離</div>
                  <div className="font-display text-xl" style={{ color: intensity.color }}>
                    約 {typhoon.distanceFromIshigaki}
                    <span className="text-sm ml-0.5">km</span>
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: "var(--c-muted)" }}>
                    現在位置: {typhoon.currentPosition.lat.toFixed(1)}°N, {typhoon.currentPosition.lng.toFixed(1)}°E
                  </div>
                </div>
              </div>
            </div>

            {/* Forecast table */}
            {typhoon.forecast.length > 0 && (
              <div className="px-4 pb-4">
                <div className="data-label mb-2">進路予報</div>
                <div className="space-y-1.5">
                  {typhoon.forecast.map((fp, j) => (
                    <div
                      key={j}
                      className="flex items-center justify-between text-xs rounded-lg px-3 py-2"
                      style={{
                        background: "rgba(255,255,255,0.02)",
                        border: "1px solid var(--c-border)",
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <Clock size={11} color="var(--c-muted)" strokeWidth={1.8} />
                        <span style={{ color: "var(--c-muted)" }}>
                          {formatDate(fp.time)}
                        </span>
                      </div>
                      <div style={{ color: "var(--c-text)" }}>
                        {fp.lat.toFixed(1)}°N {fp.lng.toFixed(1)}°E
                        <span style={{ color: "var(--c-muted)" }} className="ml-1.5">
                          予報円 {fp.probabilityCircleRadius}km
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Updated at */}
            <div
              className="px-4 py-2 text-xs"
              style={{
                color: "var(--c-muted)",
                borderTop: "1px solid var(--c-border)",
              }}
            >
              更新: {formatDate(typhoon.updatedAt)}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
