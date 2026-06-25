import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);
const FROM = process.env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev";

export interface AlertEmailProps {
  to: string;
  startDate: string;
  endDate: string;
  warnings: { name: string; status: string }[];
  hasTyphoonAlert: boolean;
  headlineText: string;
}

export async function sendAlertEmail(props: AlertEmailProps) {
  const { to, startDate, endDate, warnings, hasTyphoonAlert, headlineText } = props;

  const subject = hasTyphoonAlert
    ? "【石垣島台風情報】⚠ 台風警報が発令されました"
    : "【石垣島台風情報】気象注意報が発令されました";

  const warningList = warnings.map((w) => `・${w.name}（${w.status}）`).join("\n");
  const tripPeriod = `${new Date(startDate).toLocaleDateString("ja-JP")} 〜 ${new Date(endDate).toLocaleDateString("ja-JP")}`;

  const htmlBody = `
    <div style="font-family: 'Hiragino Sans', 'Yu Gothic', sans-serif; max-width: 600px; margin: 0 auto; background: #040d18; color: #d9ecf7; border-radius: 12px; overflow: hidden;">
      <!-- Header -->
      <div style="background: ${hasTyphoonAlert ? "linear-gradient(90deg, rgba(239,68,68,0.3), rgba(239,68,68,0.1))" : "linear-gradient(90deg, rgba(245,158,11,0.3), rgba(245,158,11,0.1))"}; padding: 20px 24px; border-bottom: 1px solid ${hasTyphoonAlert ? "rgba(239,68,68,0.4)" : "rgba(245,158,11,0.4)"};">
        <div style="font-size: 12px; letter-spacing: 2px; color: ${hasTyphoonAlert ? "#ef4444" : "#f59e0b"}; margin-bottom: 6px;">石垣島台風情報 / ISHIGAKI TYPHOON WATCH</div>
        <div style="font-size: 20px; font-weight: bold; color: ${hasTyphoonAlert ? "#ef4444" : "#f59e0b"};">
          ${hasTyphoonAlert ? "🌀 台風警報発令中" : "⚠ 気象注意報発令中"}
        </div>
      </div>

      <!-- Body -->
      <div style="padding: 24px;">
        ${headlineText ? `<p style="margin-bottom: 16px; color: #d9ecf7;">${headlineText}</p>` : ""}

        <!-- Trip info -->
        <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(26,58,92,0.8); border-radius: 8px; padding: 16px; margin-bottom: 16px;">
          <div style="font-size: 11px; letter-spacing: 1px; color: #567a96; margin-bottom: 8px;">ご登録の渡航期間</div>
          <div style="font-size: 18px; color: #00d4c8;">${tripPeriod}</div>
        </div>

        <!-- Warnings -->
        ${warnings.length > 0 ? `
        <div style="background: rgba(239,68,68,0.08); border: 1px solid rgba(239,68,68,0.3); border-radius: 8px; padding: 16px; margin-bottom: 16px;">
          <div style="font-size: 11px; letter-spacing: 1px; color: #567a96; margin-bottom: 10px;">発令中の警報・注意報</div>
          ${warnings.map(w => `
            <div style="display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid rgba(239,68,68,0.15);">
              <span style="color: #d9ecf7;">${w.name}</span>
              <span style="color: #ff6b6b; font-size: 12px;">${w.status}</span>
            </div>
          `).join("")}
        </div>
        ` : ""}

        <!-- Actions -->
        <p style="font-size: 13px; color: #567a96; line-height: 1.7; margin-bottom: 16px;">
          渡航・フライト・フェリーへの影響が出る可能性があります。<br>
          最新情報は以下の公式情報をご確認ください。
        </p>

        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          <a href="https://www.jma.go.jp/bosai/map.html#5/26/128/&elem=root&typhoon=all&contents=typhoon"
             style="display: inline-block; padding: 10px 16px; background: rgba(0,212,200,0.15); color: #00d4c8; border: 1px solid rgba(0,212,200,0.3); border-radius: 8px; text-decoration: none; font-size: 13px;">
            気象庁 台風情報
          </a>
        </div>
      </div>

      <!-- Footer -->
      <div style="padding: 16px 24px; border-top: 1px solid rgba(26,58,92,0.8); font-size: 11px; color: #2d5a7a;">
        <p>本メールは石垣島台風情報アプリへのご登録に基づき送信しています。</p>
        <p>本アプリは参考情報の提供を目的としており、公式の防災情報ではありません。</p>
        <p>出典：気象庁ホームページ</p>
      </div>
    </div>
  `;

  return resend.emails.send({
    from: `石垣島台風情報 <${FROM}>`,
    to,
    subject,
    html: htmlBody,
  });
}

export async function sendConfirmationEmail(to: string, startDate: string, endDate: string) {
  const tripPeriod = `${new Date(startDate).toLocaleDateString("ja-JP")} 〜 ${new Date(endDate).toLocaleDateString("ja-JP")}`;

  return resend.emails.send({
    from: `石垣島台風情報 <${FROM}>`,
    to,
    subject: "【石垣島台風情報】渡航日程の登録が完了しました",
    html: `
      <div style="font-family: 'Hiragino Sans', sans-serif; max-width: 600px; margin: 0 auto; background: #040d18; color: #d9ecf7; border-radius: 12px; overflow: hidden;">
        <div style="background: linear-gradient(90deg, rgba(0,212,200,0.2), rgba(0,212,200,0.05)); padding: 20px 24px; border-bottom: 1px solid rgba(0,212,200,0.3);">
          <div style="font-size: 12px; letter-spacing: 2px; color: #00d4c8; margin-bottom: 6px;">石垣島台風情報</div>
          <div style="font-size: 18px; color: #00d4c8;">✅ 渡航日程の登録が完了しました</div>
        </div>
        <div style="padding: 24px;">
          <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(26,58,92,0.8); border-radius: 8px; padding: 16px; margin-bottom: 16px;">
            <div style="font-size: 11px; letter-spacing: 1px; color: #567a96; margin-bottom: 8px;">登録した渡航期間</div>
            <div style="font-size: 18px; color: #00d4c8;">${tripPeriod}</div>
          </div>
          <p style="font-size: 13px; color: #567a96; line-height: 1.7;">
            渡航期間中に石垣島地方で台風警報・注意報が発令された場合、このメールアドレスにお知らせします。<br>
            快適な石垣島旅行をお楽しみください。
          </p>
        </div>
        <div style="padding: 16px 24px; border-top: 1px solid rgba(26,58,92,0.8); font-size: 11px; color: #2d5a7a;">
          <p>本アプリは参考情報の提供を目的としており、公式の防災情報ではありません。</p>
        </div>
      </div>
    `,
  });
}
