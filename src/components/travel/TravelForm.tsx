"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Mail, Bell, CheckCircle, AlertCircle, ArrowRight, Loader } from "lucide-react";

type FormState = "idle" | "loading" | "success" | "error";

export default function TravelForm() {
  const today = new Date().toISOString().split("T")[0];

  const [email, setEmail] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [notifyDaysBefore, setNotifyDaysBefore] = useState("1");
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/travel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          startDate,
          endDate,
          notifyDaysBefore: parseInt(notifyDaysBefore),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(data.error ?? "登録に失敗しました");
        setFormState("error");
      } else {
        setFormState("success");
      }
    } catch {
      setErrorMessage("ネットワークエラーが発生しました");
      setFormState("error");
    }
  };

  if (formState === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card-glass p-8 text-center"
        style={{ borderColor: "rgba(0,212,122,0.3)" }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
          className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
          style={{
            background: "rgba(0,212,122,0.12)",
            border: "1px solid rgba(0,212,122,0.3)",
            boxShadow: "0 0 24px rgba(0,212,122,0.2)",
          }}
        >
          <CheckCircle size={28} color="#00d47a" strokeWidth={1.5} />
        </motion.div>
        <h3 className="font-display text-xl tracking-wide mb-2" style={{ color: "#00d47a" }}>
          登録完了
        </h3>
        <p className="text-sm mb-4" style={{ color: "var(--c-muted)" }}>
          渡航日程を登録しました。確認メールをお送りしています。<br />
          台風・警報発令時にメールでお知らせします。
        </p>
        <div
          className="rounded-lg p-3 mb-5 text-sm"
          style={{
            background: "rgba(0,212,122,0.06)",
            border: "1px solid rgba(0,212,122,0.2)",
            color: "var(--c-muted)",
          }}
        >
          <div className="font-display text-base mb-1" style={{ color: "var(--c-aqua)" }}>
            {new Date(startDate).toLocaleDateString("ja-JP")} 〜 {new Date(endDate).toLocaleDateString("ja-JP")}
          </div>
          <div className="text-xs">{email}</div>
        </div>
        <button
          onClick={() => {
            setFormState("idle");
            setEmail("");
            setStartDate("");
            setEndDate("");
          }}
          className="text-xs px-4 py-2 rounded-lg transition-all hover:opacity-80"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid var(--c-border)",
            color: "var(--c-muted)",
          }}
        >
          別の日程を登録する
        </button>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="card-glass p-6 space-y-5"
    >
      {/* Email */}
      <div>
        <label className="data-label mb-2 flex items-center gap-1.5">
          <Mail size={12} color="var(--c-muted)" strokeWidth={1.8} />
          メールアドレス
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid var(--c-border)",
            color: "var(--c-text)",
            fontFamily: "var(--font-noto)",
          }}
          onFocus={(e) => (e.target.style.borderColor = "rgba(0,212,200,0.5)")}
          onBlur={(e) => (e.target.style.borderColor = "var(--c-border)")}
        />
      </div>

      {/* Date range */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="data-label mb-2 flex items-center gap-1.5">
            <Calendar size={12} color="var(--c-muted)" strokeWidth={1.8} />
            渡航開始日
          </label>
          <input
            type="date"
            required
            min={today}
            value={startDate}
            onChange={(e) => {
              setStartDate(e.target.value);
              if (endDate && e.target.value > endDate) setEndDate(e.target.value);
            }}
            className="w-full px-3 py-3 rounded-lg text-sm outline-none transition-all"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid var(--c-border)",
              color: "var(--c-text)",
              fontFamily: "var(--font-noto)",
              colorScheme: "dark",
            }}
            onFocus={(e) => (e.target.style.borderColor = "rgba(0,212,200,0.5)")}
            onBlur={(e) => (e.target.style.borderColor = "var(--c-border)")}
          />
        </div>
        <div>
          <label className="data-label mb-2">渡航終了日</label>
          <input
            type="date"
            required
            min={startDate || today}
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full px-3 py-3 rounded-lg text-sm outline-none transition-all"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid var(--c-border)",
              color: "var(--c-text)",
              fontFamily: "var(--font-noto)",
              colorScheme: "dark",
            }}
            onFocus={(e) => (e.target.style.borderColor = "rgba(0,212,200,0.5)")}
            onBlur={(e) => (e.target.style.borderColor = "var(--c-border)")}
          />
        </div>
      </div>

      {/* Notify days before */}
      <div>
        <label className="data-label mb-2 flex items-center gap-1.5">
          <Bell size={12} color="var(--c-muted)" strokeWidth={1.8} />
          通知タイミング
        </label>
        <select
          value={notifyDaysBefore}
          onChange={(e) => setNotifyDaysBefore(e.target.value)}
          className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid var(--c-border)",
            color: "var(--c-text)",
            fontFamily: "var(--font-noto)",
          }}
        >
          <option value="0" style={{ background: "#0a1e35" }}>当日のみ通知</option>
          <option value="1" style={{ background: "#0a1e35" }}>1日前から通知（推奨）</option>
          <option value="2" style={{ background: "#0a1e35" }}>2日前から通知</option>
          <option value="3" style={{ background: "#0a1e35" }}>3日前から通知</option>
        </select>
      </div>

      {/* Error message */}
      <AnimatePresence>
        {formState === "error" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-center gap-2 px-3 py-2.5 rounded-lg"
            style={{
              background: "rgba(239,68,68,0.08)",
              border: "1px solid rgba(239,68,68,0.3)",
            }}
          >
            <AlertCircle size={14} color="#ef4444" strokeWidth={1.8} className="flex-shrink-0" />
            <span className="text-xs" style={{ color: "#ff6b6b" }}>
              {errorMessage}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Privacy note */}
      <p className="text-xs leading-relaxed" style={{ color: "var(--c-muted)" }}>
        メールアドレスは台風・警報通知の送信にのみ使用します。第三者への提供は行いません。
      </p>

      {/* Submit */}
      <button
        type="submit"
        disabled={formState === "loading"}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-lg font-body font-medium text-sm transition-all hover:opacity-80 disabled:opacity-60"
        style={{
          background: "linear-gradient(90deg, rgba(0,212,200,0.2), rgba(0,212,200,0.12))",
          border: "1px solid rgba(0,212,200,0.35)",
          color: "var(--c-aqua)",
        }}
      >
        {formState === "loading" ? (
          <>
            <Loader size={15} className="animate-spin" strokeWidth={2} />
            登録中...
          </>
        ) : (
          <>
            <Calendar size={15} strokeWidth={1.8} />
            渡航日程を登録する
            <ArrowRight size={14} strokeWidth={2} />
          </>
        )}
      </button>
    </motion.form>
  );
}
