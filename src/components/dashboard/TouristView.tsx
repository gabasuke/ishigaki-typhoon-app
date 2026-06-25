"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Plane, Ship, Calendar } from "lucide-react";
import { WeatherData } from "@/types";
import { ThreatLevel } from "@/lib/jma/weatherCodes";

import type { Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.25, 0.1, 0.25, 1] } },
};

interface Props {
  data: WeatherData;
  threatLevel: ThreatLevel;
}

interface InfoCard {
  icon: React.ReactNode;
  title: string;
  status: string;
  statusColor: string;
  detail: string;
}

export default function TouristView({ data, threatLevel }: Props) {
  const today = data.forecasts[0];

  const getFlightImpact = (): InfoCard => {
    if (threatLevel === "danger") {
      return {
        icon: <Plane size={18} color="#ef4444" strokeWidth={1.8} />,
        title: "フライト・航空便",
        status: "欠航リスク 高",
        statusColor: "#ef4444",
        detail: "台風の影響により、航空便が欠航・遅延する可能性があります。航空会社の公式情報をご確認ください。",
      };
    }
    if (threatLevel === "watch") {
      return {
        icon: <Plane size={18} color="#f59e0b" strokeWidth={1.8} />,
        title: "フライト・航空便",
        status: "要注意",
        statusColor: "#f59e0b",
        detail: "気象注意報が出ています。運航状況は各航空会社へご確認ください。",
      };
    }
    return {
      icon: <Plane size={18} color="#00d47a" strokeWidth={1.8} />,
      title: "フライト・航空便",
      status: "通常運航",
      statusColor: "#00d47a",
      detail: "現在、飛行に影響する警報はありません。快適な空の旅をお楽しみください。",
    };
  };

  const getFerryImpact = (): InfoCard => {
    const wave = today?.wave ?? "";
    const highWave = wave.includes("2") || wave.includes("3") || wave.includes("4");
    if (threatLevel === "danger" || highWave) {
      return {
        icon: <Ship size={18} color="#ef4444" strokeWidth={1.8} />,
        title: "フェリー・船便",
        status: highWave ? "一部欠航の可能性" : "欠航リスク 高",
        statusColor: "#ef4444",
        detail: `波が高い状況です（${wave || "荒天"}）。フェリーの運行状況は各船会社へご確認ください。`,
      };
    }
    return {
      icon: <Ship size={18} color="#00d47a" strokeWidth={1.8} />,
      title: "フェリー・船便",
      status: "通常運航",
      statusColor: "#00d47a",
      detail: "現在、船便への影響はありません。離島観光をお楽しみいただけます。",
    };
  };

  const cards: InfoCard[] = [getFlightImpact(), getFerryImpact()];

  return (
    <motion.div
      className="space-y-5"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Impact cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            className="card-glass p-4"
            style={{
              borderColor:
                card.statusColor === "#00d47a"
                  ? "rgba(0,212,122,0.2)"
                  : card.statusColor === "#f59e0b"
                  ? "rgba(245,158,11,0.2)"
                  : "rgba(239,68,68,0.2)",
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              {card.icon}
              <span className="text-sm font-body" style={{ color: "var(--c-muted)" }}>
                {card.title}
              </span>
            </div>
            <div className="font-display text-lg tracking-wide mb-1" style={{ color: card.statusColor }}>
              {card.status}
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--c-muted)" }}>
              {card.detail}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Weather overview */}
      {data.overview && (
        <motion.div variants={itemVariants} className="card-glass p-4">
          <div className="data-label mb-2">天気概況（石垣島地方気象台）</div>
          <p className="text-sm leading-relaxed" style={{ color: "var(--c-muted)" }}>
            {data.overview}
          </p>
        </motion.div>
      )}

      {/* CTA: Travel schedule registration */}
      <motion.div
        variants={itemVariants}
        className="card-glass p-5"
        style={{
          background: "linear-gradient(135deg, rgba(0,212,200,0.06), rgba(0,212,200,0.02))",
          borderColor: "rgba(0,212,200,0.2)",
        }}
      >
        <div className="flex items-center gap-3 flex-wrap justify-between">
          <div className="flex items-start gap-3">
            <div
              className="mt-0.5 p-1.5 rounded-lg flex-shrink-0"
              style={{
                background: "rgba(0,212,200,0.1)",
                border: "1px solid rgba(0,212,200,0.2)",
              }}
            >
              <Calendar size={16} color="var(--c-aqua)" strokeWidth={1.8} />
            </div>
            <div>
              <div className="font-display text-base tracking-wide" style={{ color: "var(--c-aqua)" }}>
                渡航日程を登録して台風アラートを受け取る
              </div>
              <p className="text-xs mt-1" style={{ color: "var(--c-muted)" }}>
                渡航期間を登録しておくと、台風・警報発令時にメールでお知らせします
              </p>
            </div>
          </div>
          <Link
            href="/travel"
            className="flex-shrink-0 px-4 py-2 rounded-lg text-sm font-body font-medium transition-all hover:opacity-80"
            style={{
              background: "rgba(0,212,200,0.15)",
              color: "var(--c-aqua)",
              border: "1px solid rgba(0,212,200,0.3)",
            }}
          >
            日程を登録 →
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}
