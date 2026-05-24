import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  // Allow only POST
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, phone, message } = req.body || {};

  if (!name || !phone) {
    return res.status(400).json({ error: "שם וטלפון הם שדות חובה" });
  }

  // Basic sanitization
  const safeName = String(name).slice(0, 100);
  const safePhone = String(phone).slice(0, 20);
  const safeMessage = message ? String(message).slice(0, 1000) : "לא הוזנה הודעה";

  try {
    await resend.emails.send({
      from: "ואקנין אינסטלציה <noreply@vakninplumber.co.il>",
      to: ["vaknin70@gmail.com"],
      subject: `פנייה חדשה מהאתר — ${safeName}`,
      html: `
        <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px;">
          <h2 style="color: #1e3a5f; font-size: 22px; margin-bottom: 20px; border-bottom: 2px solid #3b82f6; padding-bottom: 10px;">
            📬 פנייה חדשה מאתר ואקנין אינסטלציה
          </h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 12px; background: #f8fafc; border-radius: 8px; font-weight: bold; color: #475569; width: 120px;">שם:</td>
              <td style="padding: 12px; color: #1e293b; font-size: 16px;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 12px; font-weight: bold; color: #475569;">טלפון:</td>
              <td style="padding: 12px; color: #1e293b; font-size: 16px;">
                <a href="tel:${safePhone}" style="color: #3b82f6; text-decoration: none;">${safePhone}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 12px; background: #f8fafc; border-radius: 8px; font-weight: bold; color: #475569; vertical-align: top;">הודעה:</td>
              <td style="padding: 12px; color: #1e293b; font-size: 15px; line-height: 1.6;">${safeMessage}</td>
            </tr>
          </table>
          <div style="margin-top: 24px; padding: 16px; background: #eff6ff; border-radius: 8px; font-size: 13px; color: #64748b;">
            נשלח מאתר vakninplumber.co.il
          </div>
        </div>
      `,
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("Resend error:", error);
    return res.status(500).json({ error: "שגיאה בשליחת ההודעה. נסו שוב או פנו בוואטסאפ." });
  }
}
