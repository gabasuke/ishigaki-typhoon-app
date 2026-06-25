"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Map } from "lucide-react";
import { WeatherData } from "@/types";
import { getThreatLevel } from "@/lib/jma/weatherCodes";
import ThreatOrb from "@/components/ui/ThreatOrb";
import AlertBanner from "@/components/ui/AlertBanner";
import CurrentWeather from "@/components/dashboard/CurrentWeather";
import ForecastCards from "@/components/dashboard/ForecastCards";
import TouristView from "@/components/dashboard/TouristView";
import ResidentView from "@/components/dashboard/ResidentView";

interface Props {
  data: WeatherData;
}

type Tab = "tourist" | "resident";

export default function Dashboard({ data }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("tourist");
  const threatLevel = getThreatLevel(data.hasTyphoonAlert, data.warnings.length);

  const tabs: { id: Tab; label: string; sub: string }[] = [
    { id: "tourist", label: "観光客の方へ", sub: "渡航・欠航リスク" },
    { id: "resident", label: "地元の方へ", sub: "生活・警報情報" },
  ];

  const fetchedAt = new Date(data.fetchedAt);
  const fetchedStr = fetchedAt.toLocaleTimeString("ja-JP", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return (
    <div className="relative z-10">
      {/* Alert banner */}
      <AlertBanner
        warnings={data.warnings}
        hasTyphoonAlert={data.hasTyphoonAlert}
        headlineText={data.headlineText}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-8">
        {/* Hero section */}
        <section>
          {/* Mobile: compact horizontal strip / Desktop: side-by-side */}
          <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-4 items-start">
            {/* Threat orb + location — row on mobile, column on desktop */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="card-glass flex lg:flex-col items-center gap-4 lg:gap-4 p-4 lg:p-6 lg:w-56"
              style={{
                background:
                  threatLevel === "danger"
                    ? "linear-gradient(160deg, rgba(239,68,68,0.06) 0%, rgba(10,30,53,1) 60%)"
                    : threatLevel === "watch"
                    ? "linear-gradient(160deg, rgba(245,158,11,0.06) 0%, rgba(10,30,53,1) 60%)"
                    : "linear-gradient(160deg, rgba(0,212,200,0.05) 0%, rgba(10,30,53,1) 60%)",
              }}
            >
              {/* Orb: smaller on mobile */}
              <div className="scale-75 lg:scale-100 flex-shrink-0 origin-center">
                <ThreatOrb level={threatLevel} />
              </div>

              {/* Text group: left-aligned on mobile, centered on desktop */}
              <div className="flex-1 lg:flex-none lg:text-center lg:w-full">
                <div
                  className="font-display text-lg lg:text-xl tracking-widest"
                  style={{ color: "var(--c-text)" }}
                >
                  八重山地方
                </div>
                <div
                  className="text-xs tracking-widest mt-0.5 hidden sm:block"
                  style={{ color: "var(--c-muted)" }}
                >
                  YAEYAMA / ISHIGAKI
                </div>
                <div
                  className="text-xs mt-2 lg:mt-0 lg:hidden"
                  style={{ color: "var(--c-muted)" }}
                >
                  <span className="data-label">更新</span> {fetchedStr}
                </div>
              </div>

              {/* Updated time: desktop only */}
              <div
                className="hidden lg:block text-center text-xs"
                style={{ color: "var(--c-muted)" }}
              >
                <div className="data-label mb-0.5">最終更新</div>
                <div>{fetchedStr}</div>
              </div>
            </motion.div>

            {/* Current weather */}
            <CurrentWeather data={data} />
          </div>
        </section>

        {/* Forecast */}
        <section>
          <ForecastCards forecasts={data.forecasts} />
        </section>

        {/* Typhoon track link */}
        <section>
          <Link
            href="/typhoon"
            className="flex items-center justify-between p-4 rounded-xl transition-all hover:opacity-80 group"
            style={{
              background: "linear-gradient(90deg, rgba(0,212,200,0.06), rgba(0,212,200,0.02))",
              border: "1px solid rgba(0,212,200,0.2)",
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{
                  background: "rgba(0,212,200,0.1)",
                  border: "1px solid rgba(0,212,200,0.25)",
                }}
              >
                <Map size={18} color="var(--c-aqua)" strokeWidth={1.8} />
              </div>
              <div>
                <div className="font-display text-sm tracking-wide" style={{ color: "var(--c-aqua)" }}>
                  台風進路・接近予測マップ
                </div>
                <div className="text-xs mt-0.5" style={{ color: "var(--c-muted)" }}>
                  石垣島周辺の台風進路・予報円を地図で確認
                </div>
              </div>
            </div>
            <span className="text-sm group-hover:translate-x-1 transition-transform" style={{ color: "var(--c-aqua)" }}>
              →
            </span>
          </Link>
        </section>

        {/* Tab section */}
        <section>
          {/* Tab bar */}
          <div
            className="flex gap-1 p-1 rounded-xl mb-5 w-full sm:w-auto sm:inline-flex"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid var(--c-border)",
            }}
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="relative flex-1 sm:flex-none px-5 py-2.5 rounded-lg text-left transition-all duration-200"
                  style={{
                    color: isActive ? "var(--c-text)" : "var(--c-muted)",
                  }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="tab-bg"
                      className="absolute inset-0 rounded-lg"
                      style={{
                        background: "rgba(0,212,200,0.1)",
                        border: "1px solid rgba(0,212,200,0.2)",
                      }}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <div className="relative">
                    <div className="text-sm font-body font-medium">{tab.label}</div>
                    <div className="text-xs mt-0.5" style={{ color: "var(--c-muted)" }}>
                      {tab.sub}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Tab content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "tourist" ? (
                <TouristView data={data} threatLevel={threatLevel} />
              ) : (
                <ResidentView data={data} threatLevel={threatLevel} />
              )}
            </motion.div>
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}
