"use client";

import { useEffect, useState } from "react";
import { Wind } from "lucide-react";

export default function Header() {
  const [time, setTime] = useState<string>("");
  const [date, setDate] = useState<string>("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("ja-JP", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
      setDate(
        now.toLocaleDateString("ja-JP", {
          year: "numeric",
          month: "long",
          day: "numeric",
          weekday: "short",
        })
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header
      className="relative z-10 border-b"
      style={{ borderColor: "var(--c-border)" }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(4,13,24,0.95), rgba(4,13,24,0.8))",
          backdropFilter: "blur(12px)",
        }}
      />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Logo / Title */}
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              background: "rgba(0,212,200,0.1)",
              border: "1px solid rgba(0,212,200,0.25)",
            }}
          >
            <Wind size={16} color="var(--c-aqua)" strokeWidth={1.8} />
          </div>
          <div>
            <h1
              className="font-display text-lg leading-none tracking-widest"
              style={{ color: "var(--c-aqua)" }}
            >
              石垣島台風情報
            </h1>
            <p className="text-xs mt-0.5" style={{ color: "var(--c-muted)" }}>
              八重山地方 気象・台風情報ダッシュボード
            </p>
          </div>
        </div>

        {/* Live Clock */}
        <div className="hidden sm:block text-right">
          <div
            className="font-display text-xl tracking-widest tabular-nums"
            style={{ color: "var(--c-text)" }}
          >
            {time}
          </div>
          <div className="text-xs mt-0.5" style={{ color: "var(--c-muted)" }}>
            {date}
          </div>
        </div>
      </div>
    </header>
  );
}
