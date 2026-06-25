import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
// 新キー形式: sb_secret_*** (旧 service_role key 相当) — サーバーサイドのみ
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY!;

// サーバーサイド専用（APIルート・Server Components用）
// RLSをbypassして全操作可能。クライアントに絶対露出させないこと。
export function createServerClient() {
  return createClient(supabaseUrl, supabaseSecretKey, {
    auth: { persistSession: false },
  });
}
