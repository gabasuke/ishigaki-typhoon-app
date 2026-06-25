import Link from "next/link";
import { type LucideIcon, ArrowLeft, ExternalLink, Zap, Ship, Bus, Building2, Phone, Radio, Construction } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "生活情報 | 石垣島台風情報",
  description: "石垣島の台風時における生活情報・各機関リンク集",
};

interface InfoSection {
  icon: LucideIcon;
  title: string;
  status: "available" | "coming_soon";
  description: string;
  links: { label: string; url: string; note?: string }[];
}

const INFO_SECTIONS: InfoSection[] = [
  {
    icon: Ship,
    title: "フェリー・船便運休情報",
    status: "coming_soon",
    description: "石垣港発着の各航路（西表島・波照間島・与那国島等）の運休・欠航情報。現在はリンク集を提供。将来的にAPIで自動取得予定。",
    links: [
      { label: "安栄観光", url: "https://www.aneikankou.co.jp/", note: "石垣〜各離島" },
      { label: "八重山観光フェリー", url: "https://www.yaeyama.co.jp/", note: "石垣〜各離島" },
      { label: "福山海運", url: "https://fukuyamakaiun.com/", note: "石垣〜与那国" },
      { label: "石垣港旅客ターミナル", url: "https://ishigakiport.jp/", note: "運行状況まとめ" },
    ],
  },
  {
    icon: Zap,
    title: "停電・電力情報",
    status: "coming_soon",
    description: "台風接近時の計画停電・復旧情報。沖縄電力の公式サイトで確認できます。自動取得は将来拡張予定。",
    links: [
      { label: "沖縄電力 停電情報", url: "https://www.okiden.co.jp/service/information/", note: "リアルタイム停電マップ" },
      { label: "沖縄電力 お客さまセンター", url: "https://www.okiden.co.jp/contact/", note: "緊急連絡先" },
    ],
  },
  {
    icon: Bus,
    title: "バス・交通機関",
    status: "coming_soon",
    description: "台風時の路線バス・タクシー運行状況。各社公式サイトでご確認ください。",
    links: [
      { label: "東運観光（路線バス）", url: "https://www.azumakankou.co.jp/", note: "石垣島内バス" },
      { label: "カリー観光", url: "https://www.karikankou.com/", note: "観光バス・タクシー" },
    ],
  },
  {
    icon: Building2,
    title: "避難所・行政情報",
    status: "available",
    description: "石垣市の避難所開設情報・台風対応情報。市公式サイトおよび防災情報サイトをご確認ください。",
    links: [
      { label: "石垣市 防災・危機管理", url: "https://www.city.ishigaki.okinawa.jp/", note: "避難所・休校情報" },
      { label: "沖縄県 防災情報", url: "https://www.bousai.pref.okinawa.jp/", note: "県全体の防災情報" },
      { label: "気象庁 石垣島警報・注意報", url: "https://www.jma.go.jp/bosai/warning/#area_type=class20&area_code=474010", note: "リアルタイム警報" },
    ],
  },
  {
    icon: Phone,
    title: "緊急連絡先",
    status: "available",
    description: "台風・災害時の緊急連絡先一覧。",
    links: [
      { label: "石垣市役所", url: "tel:0980-82-1500", note: "0980-82-1500" },
      { label: "石垣海上保安部", url: "tel:0980-82-0118", note: "0980-82-0118（海難・救助）" },
      { label: "八重山警察署", url: "tel:0980-82-0110", note: "110番 / 0980-82-0110" },
      { label: "石垣消防署", url: "tel:0980-82-0119", note: "119番 / 0980-82-0119" },
    ],
  },
  {
    icon: Radio,
    title: "ラジオ・情報収集",
    status: "available",
    description: "停電時でもラジオで情報収集できます。石垣島で受信できる主な局。",
    links: [
      { label: "NHKラジオ第1（那覇）", url: "https://www.nhk.or.jp/okinawa/", note: "594kHz / FM 88.1MHz" },
      { label: "ラジオ沖縄", url: "https://www.rokinawa.co.jp/", note: "864kHz" },
      { label: "エフエム石垣島", url: "https://fmishigaki.com/", note: "87.3MHz（地元情報）" },
    ],
  },
];

export default function LocalsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6 page-enter">
          {/* Page header */}
          <div className="flex items-center gap-3 flex-wrap">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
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
              <h2 className="font-display text-xl tracking-widest" style={{ color: "var(--c-text)" }}>
                生活情報
              </h2>
              <p className="text-xs mt-0.5" style={{ color: "var(--c-muted)" }}>
                台風時の各種情報・リンク集 / 石垣島・八重山地方
              </p>
            </div>
          </div>

          {/* 将来拡張の案内バナー */}
          <div
            className="card-glass p-4 flex items-start gap-3"
            style={{ borderColor: "rgba(0,212,200,0.2)" }}
          >
            <Construction size={16} color="var(--c-aqua)" strokeWidth={1.8} className="mt-0.5 flex-shrink-0" />
            <div className="text-xs leading-relaxed" style={{ color: "var(--c-muted)" }}>
              <span style={{ color: "var(--c-aqua)" }}>フェーズ1 — リンク集として提供中。</span>
              {" "}フェリー運休・停電情報の自動取得（APIとの連携）は将来拡張予定です。
              各機関の公式サイトを直接ご確認ください。
            </div>
          </div>

          {/* セクション一覧 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {INFO_SECTIONS.map((section, i) => (
              <SectionCard key={i} section={section} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function SectionCard({ section }: { section: InfoSection }) {
  const { icon: Icon, title, status, description, links } = section;
  const isComingSoon = status === "coming_soon";

  return (
    <div
      className="card-glass p-5 flex flex-col gap-4"
      style={{
        borderColor: isComingSoon ? "var(--c-border)" : "rgba(0,212,200,0.2)",
        opacity: isComingSoon ? 0.85 : 1,
      }}
    >
      {/* Header */}
      <div className="flex items-start gap-3">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{
            background: isComingSoon ? "rgba(255,255,255,0.03)" : "rgba(0,212,200,0.1)",
            border: `1px solid ${isComingSoon ? "var(--c-border)" : "rgba(0,212,200,0.25)"}`,
          }}
        >
          <Icon
            size={18}
            color={isComingSoon ? "#567a96" : "var(--c-aqua)"}
            strokeWidth={1.8}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-display text-base tracking-wide" style={{ color: "var(--c-text)" }}>
              {title}
            </span>
            {isComingSoon && (
              <span
                className="text-xs px-2 py-0.5 rounded-full flex-shrink-0"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid var(--c-border)",
                  color: "var(--c-muted)",
                }}
              >
                自動取得: 将来実装
              </span>
            )}
          </div>
          <p className="text-xs mt-1 leading-relaxed" style={{ color: "var(--c-muted)" }}>
            {description}
          </p>
        </div>
      </div>

      {/* Links */}
      <div className="space-y-2">
        {links.map((link, j) => {
          const isPhone = link.url.startsWith("tel:");
          return (
            <a
              key={j}
              href={link.url}
              target={isPhone ? undefined : "_blank"}
              rel={isPhone ? undefined : "noopener noreferrer"}
              className="flex items-center justify-between px-3 py-2.5 rounded-lg transition-all hover:opacity-80 group"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid var(--c-border)",
              }}
            >
              <div>
                <div className="text-sm font-body" style={{ color: "var(--c-text)" }}>
                  {link.label}
                </div>
                {link.note && (
                  <div className="text-xs mt-0.5" style={{ color: "var(--c-muted)" }}>
                    {link.note}
                  </div>
                )}
              </div>
              {!isPhone && (
                <ExternalLink
                  size={13}
                  color="var(--c-muted)"
                  strokeWidth={1.8}
                  className="flex-shrink-0 ml-2 group-hover:opacity-80 transition-opacity"
                />
              )}
            </a>
          );
        })}
      </div>
    </div>
  );
}
