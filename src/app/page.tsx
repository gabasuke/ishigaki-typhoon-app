import { getWeatherData } from "@/lib/jma/client";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Dashboard from "@/components/dashboard/Dashboard";
import { WeatherData } from "@/types";

// 10分ごとに再検証
export const revalidate = 600;

// デモ用: 台風警報状態のモックデータ
function getDemoData(base: WeatherData): WeatherData {
  return {
    ...base,
    headlineText: "台風第10号が石垣島地方に接近しています。",
    warnings: [
      { name: "暴風警報", status: "発表" },
      { name: "波浪警報", status: "発表" },
      { name: "高潮注意報", status: "発表" },
    ],
    hasTyphoonAlert: true,
    forecasts: base.forecasts.map((f, i) => ({
      ...f,
      weatherCode: i === 0 ? "308" : "300",
      weather: i === 0 ? "大雨 暴風 猛烈な風" : "雨 時々 曇り",
      wind: i === 0 ? "南の風 猛烈な風" : "南の風 強く",
      wave: i === 0 ? "8メートル 猛烈なしけ" : "3メートル うねりを伴う",
      pop: i === 0 ? "100" : "80",
    })),
  };
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: { demo?: string };
}) {
  let data;
  try {
    data = await getWeatherData();
    if (searchParams.demo === "typhoon") {
      data = getDemoData(data);
    }
  } catch {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div
            className="card-glass p-8 text-center max-w-sm"
            style={{ borderColor: "rgba(239,68,68,0.3)" }}
          >
            <div className="text-3xl mb-3">⚠</div>
            <div className="font-display text-lg mb-2" style={{ color: "#ef4444" }}>
              データ取得エラー
            </div>
            <p className="text-sm" style={{ color: "var(--c-muted)" }}>
              気象庁からのデータ取得に失敗しました。しばらくしてから再読み込みしてください。
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Dashboard data={data} />
      </main>
      <Footer />
    </div>
  );
}
