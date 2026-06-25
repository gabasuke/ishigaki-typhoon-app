"use client";

import { motion } from "framer-motion";
import { ThreatLevel, THREAT_CONFIG } from "@/lib/jma/weatherCodes";

interface Props {
  level: ThreatLevel;
}

export default function ThreatOrb({ level }: Props) {
  const cfg = THREAT_CONFIG[level];

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Orb */}
      <div className="relative">
        {/* Outer rings */}
        {[1, 2].map((i) => (
          <div
            key={i}
            className="absolute rounded-full animate-radar-ping"
            style={{
              inset: `-${i * 12}px`,
              background: cfg.color,
              opacity: 0.15 / i,
              animationDelay: `${i * 0.4}s`,
              animationDuration: "2.4s",
            }}
          />
        ))}

        {/* Main orb */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative w-24 h-24 rounded-full flex flex-col items-center justify-center"
          style={{
            background: `radial-gradient(circle at 35% 35%, ${cfg.color}22, ${cfg.color}08)`,
            border: `2px solid ${cfg.borderColor}`,
            boxShadow: `0 0 32px ${cfg.color}25, inset 0 1px 0 rgba(255,255,255,0.08)`,
          }}
        >
          <span
            className="font-display text-2xl font-semibold tracking-widest"
            style={{ color: cfg.color }}
          >
            {cfg.label}
          </span>
        </motion.div>
      </div>

      {/* Status label */}
      <motion.div
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="text-center"
      >
        <div className="flex items-center gap-1.5 justify-center">
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{
              background: cfg.color,
              boxShadow: `0 0 6px ${cfg.color}`,
            }}
          />
          <span className="text-xs tracking-widest uppercase font-body"
            style={{ color: cfg.color }}>
            {cfg.sublabel}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
