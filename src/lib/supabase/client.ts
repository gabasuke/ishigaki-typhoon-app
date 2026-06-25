import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
// 新キー形式: sb_publishable_*** (旧 anon key 相当)
const supabasePublishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

// ブラウザ・クライアントコンポーネント用（公開キー）
export const supabase = createClient(supabaseUrl, supabasePublishableKey);
