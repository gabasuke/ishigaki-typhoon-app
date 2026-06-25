import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";
import { getWeatherData } from "@/lib/jma/client";
import { sendAlertEmail } from "@/lib/email/resend";

export const runtime = "nodejs";

// Vercel Cron Job または手動で呼ぶエンドポイント
// Authorization ヘッダーで簡易保護（本番では CRON_SECRET 環境変数を設定）
export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createServerClient();

  // 1. 現在の気象警報状況を取得
  let weather;
  try {
    weather = await getWeatherData();
  } catch (err) {
    return NextResponse.json({ error: "気象データ取得失敗", detail: String(err) }, { status: 500 });
  }

  const hasAlert = weather.hasTyphoonAlert || weather.warnings.length > 0;

  if (!hasAlert) {
    return NextResponse.json({ message: "現在、台風・警報なし。通知不要。", checked: new Date().toISOString() });
  }

  // 2. 通知対象の渡航日程を取得（今日±notify_days_before日が範囲内のもの）
  const today = new Date().toISOString().split("T")[0];

  const { data: schedules, error: fetchError } = await supabase
    .from("travel_schedules")
    .select("*")
    .eq("is_active", true)
    .lte("start_date", today)  // 開始日が今日以前
    .gte("end_date", today)    // 終了日が今日以降
    .or(`last_notified_at.is.null,last_notified_at.lt.${new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString()}`);

  if (fetchError) {
    console.error("[API/notifications] fetch error:", fetchError);
    return NextResponse.json({ error: "DB取得エラー" }, { status: 500 });
  }

  if (!schedules || schedules.length === 0) {
    return NextResponse.json({ message: "通知対象の渡航者なし", hasAlert, checked: new Date().toISOString() });
  }

  // 3. 各ユーザーにメール送信
  const results: { email: string; status: string }[] = [];

  for (const schedule of schedules) {
    try {
      await sendAlertEmail({
        to: schedule.email,
        startDate: schedule.start_date,
        endDate: schedule.end_date,
        warnings: weather.warnings,
        hasTyphoonAlert: weather.hasTyphoonAlert,
        headlineText: weather.headlineText,
      });

      // last_notified_at を更新（重複送信防止）
      await supabase
        .from("travel_schedules")
        .update({ last_notified_at: new Date().toISOString() })
        .eq("id", schedule.id);

      results.push({ email: schedule.email, status: "sent" });
    } catch (err) {
      console.error(`[API/notifications] email error for ${schedule.email}:`, err);
      results.push({ email: schedule.email, status: "error" });
    }
  }

  return NextResponse.json({
    message: `${results.filter((r) => r.status === "sent").length}件の通知を送信しました`,
    hasAlert,
    results,
    checked: new Date().toISOString(),
  });
}
