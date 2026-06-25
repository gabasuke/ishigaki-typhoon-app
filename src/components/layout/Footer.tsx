export default function Footer() {
  return (
    <footer
      className="relative z-10 mt-16 border-t py-8 px-4"
      style={{ borderColor: "var(--c-border)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          <div>
            <p className="text-xs" style={{ color: "var(--c-muted)" }}>
              出典：{" "}
              <a
                href="https://www.jma.go.jp/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:opacity-80 transition-opacity"
                style={{ color: "var(--c-aqua)" }}
              >
                気象庁ホームページ
              </a>
            </p>
            <p className="text-xs mt-1" style={{ color: "var(--c-muted)" }}>
              データ提供：石垣島地方気象台（八重山地方 / コード: 474000）
            </p>
          </div>
          <p
            className="text-xs max-w-sm text-right"
            style={{ color: "#2d5a7a" }}
          >
            本アプリは参考情報の提供を目的としており、公式の防災情報ではありません。
            緊急時は気象庁および自治体の公式情報を必ずご確認ください。
          </p>
        </div>
      </div>
    </footer>
  );
}
