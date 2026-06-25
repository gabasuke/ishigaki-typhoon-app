"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Zap, Bus, GraduationCap, ShieldCheck, ChevronRight, LifeBuoy } from "lucide-react";

import type { Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.25, 0.1, 0.25, 1] } },
};
import { WeatherData } from "@/types";
import { ThreatLevel } from "@/lib/jma/weatherCodes";

interface Props {
  data: WeatherData;
  threatLevel: ThreatLevel;
}

export default function ResidentView({ data, threatLevel }: Props) {
  const isWatch = threatLevel === "watch";
  const isDanger = threatLevel === "danger";
  const isAffected = isWatch || isDanger;

  const lifeItems = [
    {
      Icon: Zap,
      title: "停電情報",
      link: "https://www.okiden.co.jp/",
      linkLabel: "沖縄電力",
      status: isDanger ? "停電注意" : "情報なし",
      color: isDanger ? "#f59e0b" : "var(--c-muted)",
      iconColor: isDanger ? "#f59e0b" : "#567a96",
    },
    {
      Icon: Bus,
      title: "バス運行",
      link: "https://www.azumakankou.co.jp/",
      linkLabel: "東運観光",
      status: isAffected ? "運休の可能性" : "通常運行",
      color: isAffected ? "#f59e0b" : "#00d47a",
      iconColor: isAffected ? "#f59e0b" : "#00d47a",
    },
    {
      Icon: GraduationCap,
      title: "休校情報",
      link: "https://www.city.ishigaki.okinawa.jp/",
      linkLabel: "石垣市公式",
      status: isDanger ? "市公式を確認" : "通常授業",
      color: isDanger ? "#f59e0b" : "var(--c-muted)",
      iconColor: isDanger ? "#f59e0b" : "#567a96",
    },
  ];

  return (
    <motion.div
      className="space-y-5"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Warnings */}
      <motion.div
        variants={itemVariants}
        className="card-glass p-4"
        style={{
          borderColor:
            data.warnings.length > 0
              ? "rgba(239,68,68,0.25)"
              : "rgba(0,212,122,0.2)",
        }}
      >
        <div className="data-label mb-3">警報・注意報</div>
        {data.warnings.length === 0 ? (
          <div className="flex items-center gap-2">
            <ShieldCheck size={16} color="#00d47a" strokeWidth={1.8} />
            <span className="text-sm" style={{ color: "#00d47a" }}>
              現在、有効な警報・注意報はありません
            </span>
          </div>
        ) : (
          <div className="space-y-2">
            {data.warnings.map((w, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-2 rounded-lg"
                style={{ background: "rgba(239,68,68,0.08)" }}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: "#ef4444" }}
                  />
                  <span className="text-sm" style={{ color: "var(--c-text)" }}>
                    {w.name}
                  </span>
                </div>
                <span
                  className="text-xs px-2 py-0.5 rounded"
                  style={{
                    background: "rgba(239,68,68,0.15)",
                    color: "#ff6b6b",
                  }}
                >
                  {w.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Life impact info */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-2 sm:grid-cols-3 gap-3"
      >
        {lifeItems.map((item, i) => (
          <div key={i} className="card-glass p-3">
            <div className="mb-2">
              <item.Icon
                size={20}
                color={item.iconColor}
                strokeWidth={1.8}
              />
            </div>
            <div className="data-label mb-1">{item.title}</div>
            <div
              className="text-xs font-body mb-1.5"
              style={{ color: item.color }}
            >
              {item.status}
            </div>
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs underline underline-offset-2 hover:opacity-70 transition-opacity"
              style={{ color: "var(--c-aqua-dim)" }}
            >
              {item.linkLabel} →
            </a>
          </div>
        ))}
      </motion.div>

      {/* Overview text */}
      {data.overview && (
        <motion.div
          variants={itemVariants}
          className="card-glass p-4"
        >
          <div className="data-label mb-2">詳細気象概況</div>
          <p className="text-sm leading-relaxed" style={{ color: "var(--c-muted)" }}>
            {data.overview}
          </p>
        </motion.div>
      )}

      {/* 生活情報ページへのCTAカード */}
      <motion.div variants={itemVariants}>
        <Link
          href="/locals"
          className="card-glass p-4 flex items-center gap-3 transition-all hover:opacity-80 group block"
          style={{ borderColor: "rgba(0,212,200,0.18)" }}
        >
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{
              background: "rgba(0,212,200,0.1)",
              border: "1px solid rgba(0,212,200,0.25)",
            }}
          >
            <LifeBuoy size={18} color="var(--c-aqua)" strokeWidth={1.8} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-body" style={{ color: "var(--c-text)" }}>
              生活情報・リンク集
            </div>
            <div className="text-xs mt-0.5" style={{ color: "var(--c-muted)" }}>
              フェリー運休・停電・避難所・緊急連絡先
            </div>
          </div>
          <ChevronRight size={14} color="var(--c-muted)" strokeWidth={2} className="flex-shrink-0" />
        </Link>
      </motion.div>

      {/* Links */}
      <motion.div variants={itemVariants} className="flex flex-wrap gap-2">
        <a
          href="https://www.jma.go.jp/bosai/map.html#5/26/128/&elem=root&typhoon=all&contents=typhoon"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid var(--c-border)",
            color: "var(--c-muted)",
          }}
        >
          気象庁 台風情報 →
        </a>
        <Link
          href="/statistics"
          className="text-xs px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid var(--c-border)",
            color: "var(--c-muted)",
          }}
        >
          過去の台風統計 →
        </Link>
      </motion.div>
    </motion.div>
  );
}
