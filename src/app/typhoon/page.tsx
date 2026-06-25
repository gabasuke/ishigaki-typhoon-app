import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Info } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import TyphoonInfoPanel from "@/components/map/TyphoonInfoPanel";
import { typhoonProvider } from "@/lib/jma/typhoon-provider";

// Leaflet は SSR 非対応のため動的インポート
const TyphoonMapClient = dynamic(
  () => import("@/components/map/TyphoonMapClient"),
  { ssr: false, loading: () => <MapSkeleton /> }
);

function MapSkeleton() {
  return (
    <div
      className="w-full h-full flex items-center justify-center"
      style={{ background: "var(--c-card)" }}
    >
      <div className="text-center">
        <div
          className="w-10 h-10 border-2 rounded-full mx-auto mb-3 animate-spin"
          style={{
            borderColor: "rgba(0,212,200,0.2)",
            borderTopColor: "var(--c-aqua)",
          }}
        />
        <div className="text-xs" style={{ color: "var(--c-muted)" }}>
          地図を読み込み中...
        </div>
      </div>
    </div>
  );
}

export const revalidate = 600;

export default async function TyphoonPage() {
  const typhoons = await typhoonProvider.getActiveTyphoons();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 relative z-10">
        {/* Page header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 page-enter">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid var(--c-border)",
                  color: "var(--c-muted)",
                }}
              >
                <ArrowLeft size={12} strokeWidth={2} />
                ダッシュボードへ
              </Link>
              <div>
                <h2
                  className="font-display text-xl tracking-widest"
                  style={{ color: "var(--c-text)" }}
                >
                  台風進路・接近予測
                </h2>
                <p className="text-xs mt-0.5" style={{ color: "var(--c-muted)" }}>
                  八重山地方 / 石垣島（24.3°N, 124.2°E）
                </p>
              </div>
            </div>

            <a
              href="https://www.jma.go.jp/bosai/map.html#5/26/128/&elem=root&typhoon=all&contents=typhoon"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
              style={{
                background: "rgba(0,212,200,0.08)",
                border: "1px solid rgba(0,212,200,0.2)",
                color: "var(--c-aqua)",
              }}
            >
              <ExternalLink size={12} strokeWidth={2} />
              気象庁 公式台風情報
            </a>
          </div>
        </div>

        {/* Main content: map + panel */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
            {/* Map */}
            <div
              className="card-glass overflow-hidden"
              style={{ height: "520px" }}
            >
              <TyphoonMapClient typhoons={typhoons} />
            </div>

            {/* Info panel */}
            <div className="flex flex-col gap-4">
              <TyphoonInfoPanel typhoons={typhoons} />

              {/* Phase 1 notice */}
              <div
                className="card-glass p-4"
                style={{ borderColor: "rgba(0,212,200,0.15)" }}
              >
                <div className="flex items-start gap-2">
                  <Info
                    size={14}
                    color="var(--c-aqua)"
                    strokeWidth={1.8}
                    className="mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <div
                      className="text-xs font-body font-medium mb-1"
                      style={{ color: "var(--c-aqua)" }}
                    >
                      フェーズ1 — デモ進路データ表示中
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: "var(--c-muted)" }}>
                      現在表示の進路予報はモックデータです。
                      正確な台風情報は気象庁公式サイトをご確認ください。
                      フェーズ2で DMDATA.JP 等の実データに切り替え予定です。
                    </p>
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className="card-glass p-4">
                <div className="data-label mb-3">凡例</div>
                <div className="space-y-2">
                  {[
                    { color: "rgba(200,200,220,0.6)", dash: false, label: "過去進路" },
                    { color: "#ef4444", dash: true, label: "予報進路（破線）" },
                    { color: "#ef4444", circle: true, label: "予報円（70%確率）" },
                    { color: "rgba(0,212,200,0.5)", dash: true, label: "300km / 500km圏" },
                    { color: "#00d4c8", dot: true, label: "石垣島" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      {item.dot ? (
                        <div
                          className="w-3 h-3 rounded-full flex-shrink-0"
                          style={{
                            background: item.color,
                            boxShadow: `0 0 6px ${item.color}`,
                          }}
                        />
                      ) : item.circle ? (
                        <div
                          className="w-10 h-4 rounded flex-shrink-0 flex items-center justify-center"
                          style={{
                            border: `1.5px solid ${item.color}`,
                            background: `${item.color}15`,
                          }}
                        />
                      ) : (
                        <div
                          className="w-10 h-0.5 flex-shrink-0"
                          style={{
                            background: item.dash
                              ? `repeating-linear-gradient(90deg, ${item.color} 0, ${item.color} 4px, transparent 4px, transparent 7px)`
                              : item.color,
                          }}
                        />
                      )}
                      <span className="text-xs" style={{ color: "var(--c-muted)" }}>
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
