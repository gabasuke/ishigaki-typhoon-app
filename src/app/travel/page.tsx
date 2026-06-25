import Link from "next/link";
import { ArrowLeft, Bell, Shield, Mail } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import TravelForm from "@/components/travel/TravelForm";

export const metadata = {
  title: "渡航日程登録 | 石垣島台風情報",
  description: "石垣島への渡航日程を登録して台風・警報発令時のメール通知を受け取る",
};

export default function TravelPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 relative z-10">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6">
          {/* Back link */}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg mb-6 transition-all hover:opacity-80"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid var(--c-border)",
              color: "var(--c-muted)",
            }}
          >
            <ArrowLeft size={12} strokeWidth={2} />
            ダッシュボードへ
          </Link>

          {/* Page title */}
          <div className="mb-6">
            <h2
              className="font-display text-2xl tracking-widest mb-1"
              style={{ color: "var(--c-text)" }}
            >
              渡航日程・アラート登録
            </h2>
            <p className="text-sm" style={{ color: "var(--c-muted)" }}>
              渡航期間中に石垣島地方で台風・警報が発令された場合、メールでお知らせします
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { Icon: Bell, label: "台風警報時に即通知" },
              { Icon: Shield, label: "最小限の情報のみ保存" },
              { Icon: Mail, label: "確認メールをすぐ送信" },
            ].map(({ Icon, label }, i) => (
              <div
                key={i}
                className="card-glass p-3 text-center"
                style={{ borderColor: "rgba(0,212,200,0.15)" }}
              >
                <Icon
                  size={18}
                  color="var(--c-aqua)"
                  strokeWidth={1.5}
                  className="mx-auto mb-1.5"
                />
                <div className="text-xs" style={{ color: "var(--c-muted)" }}>
                  {label}
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <TravelForm />

          {/* Disclaimer */}
          <div
            className="mt-4 p-4 rounded-xl text-xs leading-relaxed"
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid var(--c-border)",
              color: "var(--c-muted)",
            }}
          >
            <p className="mb-1">
              本サービスは参考情報の提供を目的としており、公式の防災情報ではありません。
            </p>
            <p>
              実際の渡航・避難判断は、気象庁および石垣市・沖縄県の公式情報をご確認ください。
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
