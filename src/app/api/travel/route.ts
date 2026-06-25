import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";
import { sendConfirmationEmail } from "@/lib/email/resend";

export const runtime = "nodejs";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidDate(dateStr: string): boolean {
  const d = new Date(dateStr);
  return !isNaN(d.getTime());
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "リクエスト形式が不正です" }, { status: 400 });
  }

  const { email, startDate, endDate, notifyDaysBefore = 1 } = body as Record<string, unknown>;

  // バリデーション
  if (!email || typeof email !== "string" || !isValidEmail(email)) {
    return NextResponse.json({ error: "有効なメールアドレスを入力してください" }, { status: 400 });
  }
  if (!startDate || typeof startDate !== "string" || !isValidDate(startDate)) {
    return NextResponse.json({ error: "渡航開始日が不正です" }, { status: 400 });
  }
  if (!endDate || typeof endDate !== "string" || !isValidDate(endDate)) {
    return NextResponse.json({ error: "渡航終了日が不正です" }, { status: 400 });
  }

  const start = new Date(startDate);
  const end = new Date(endDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (end < start) {
    return NextResponse.json({ error: "終了日は開始日以降にしてください" }, { status: 400 });
  }
  if (end < today) {
    return NextResponse.json({ error: "渡航期間が過去の日付です" }, { status: 400 });
  }
  const diffDays = (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24);
  if (diffDays > 60) {
    return NextResponse.json({ error: "渡航期間は60日以内にしてください" }, { status: 400 });
  }

  const supabase = createServerClient();

  const { data, error } = await supabase
    .from("travel_schedules")
    .insert({
      email: email.toLowerCase().trim(),
      start_date: startDate,
      end_date: endDate,
      notify_days_before: Number(notifyDaysBefore) || 1,
    })
    .select("id")
    .single();

  if (error) {
    console.error("[API/travel] Supabase insert error:", error);
    return NextResponse.json({ error: "登録に失敗しました。しばらくしてから再試行してください" }, { status: 500 });
  }

  // 登録確認メール送信（失敗しても登録自体は成功扱い）
  try {
    await sendConfirmationEmail(email, startDate, endDate);
  } catch (emailError) {
    console.error("[API/travel] Confirmation email error:", emailError);
  }

  return NextResponse.json({ success: true, id: data.id }, { status: 201 });
}
