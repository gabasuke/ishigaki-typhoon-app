-- 渡航日程テーブル
-- Supabase SQL Editorで実行してください

CREATE TABLE IF NOT EXISTS travel_schedules (
  id             UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  email          TEXT        NOT NULL,
  start_date     DATE        NOT NULL,
  end_date       DATE        NOT NULL,
  notify_days_before INT     DEFAULT 1 CHECK (notify_days_before BETWEEN 0 AND 7),
  is_active      BOOLEAN     DEFAULT TRUE,
  last_notified_at TIMESTAMPTZ,
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

-- 日付範囲での検索を高速化
CREATE INDEX IF NOT EXISTS idx_travel_schedules_active_dates
  ON travel_schedules (start_date, end_date)
  WHERE is_active = TRUE;

-- RLS有効化（サービスロールキーはbypass）
ALTER TABLE travel_schedules ENABLE ROW LEVEL SECURITY;

-- 匿名ユーザーは自分のメールアドレスで登録のみ可（SELECT不可）
CREATE POLICY "allow_insert_anon"
  ON travel_schedules FOR INSERT
  TO anon
  WITH CHECK (true);

-- 認証済みユーザー・サービスロールはフルアクセス（APIルートはservice_roleで操作）
CREATE POLICY "allow_all_service_role"
  ON travel_schedules FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);
