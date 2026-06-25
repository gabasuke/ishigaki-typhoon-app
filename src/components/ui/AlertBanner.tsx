"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Wind, AlertTriangle } from "lucide-react";
import { WarningInfo } from "@/types";

interface Props {
  warnings: WarningInfo[];
  hasTyphoonAlert: boolean;
  headlineText: string;
}

export default function AlertBanner({ warnings, hasTyphoonAlert, headlineText }: Props) {
  const isAlert = hasTyphoonAlert || warnings.length > 0;
  const isTyphoon = hasTyphoonAlert;

  return (
    <AnimatePresence>
      {isAlert && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="relative z-10 overflow-hidden"
        >
          <div
            className="relative"
            style={{
              background: isTyphoon
                ? "linear-gradient(90deg, rgba(239,68,68,0.15), rgba(239,68,68,0.08))"
                : "linear-gradient(90deg, rgba(245,158,11,0.15), rgba(245,158,11,0.08))",
              borderBottom: isTyphoon
                ? "1px solid rgba(239,68,68,0.3)"
                : "1px solid rgba(245,158,11,0.3)",
            }}
          >
            {/* Animated stripe background */}
            <div
              className="absolute inset-0 warning-stripe opacity-100"
              style={{
                backgroundImage: `repeating-linear-gradient(
                  45deg,
                  transparent,
                  transparent 12px,
                  ${isTyphoon ? "rgba(239,68,68,0.06)" : "rgba(245,158,11,0.06)"} 12px,
                  ${isTyphoon ? "rgba(239,68,68,0.06)" : "rgba(245,158,11,0.06)"} 24px
                )`,
              }}
            />

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-3">
              <div className="flex items-center gap-3 flex-wrap">
                {/* Pulsing icon */}
                <div className="relative flex-shrink-0">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center"
                    style={{
                      background: isTyphoon
                        ? "rgba(239,68,68,0.2)"
                        : "rgba(245,158,11,0.2)",
                      border: `1px solid ${isTyphoon ? "rgba(239,68,68,0.5)" : "rgba(245,158,11,0.5)"}`,
                    }}
                  >
                    {isTyphoon
                      ? <Wind size={14} color="#ef4444" strokeWidth={2} />
                      : <AlertTriangle size={14} color="#f59e0b" strokeWidth={2} />
                    }
                  </div>
                  <div
                    className="absolute inset-0 rounded-full animate-radar-ping"
                    style={{
                      background: isTyphoon
                        ? "rgba(239,68,68,0.3)"
                        : "rgba(245,158,11,0.3)",
                    }}
                  />
                </div>

                {/* Text */}
                <div>
                  <span
                    className="font-display text-sm tracking-wider"
                    style={{ color: isTyphoon ? "#ef4444" : "#f59e0b" }}
                  >
                    {isTyphoon ? "台風警報発令中" : "気象注意報発令中"}
                  </span>
                  {headlineText && (
                    <span
                      className="ml-3 text-xs"
                      style={{ color: "var(--c-text)" }}
                    >
                      {headlineText}
                    </span>
                  )}
                </div>

                {/* Warning tags */}
                <div className="flex flex-wrap gap-1.5 ml-auto">
                  {warnings.map((w, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{
                        background: isTyphoon
                          ? "rgba(239,68,68,0.15)"
                          : "rgba(245,158,11,0.15)",
                        color: isTyphoon ? "#ff6b6b" : "#fbbf24",
                        border: `1px solid ${isTyphoon ? "rgba(239,68,68,0.3)" : "rgba(245,158,11,0.3)"}`,
                      }}
                    >
                      {w.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
