import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { useState } from "react";

const contactCards = [
  {
    icon: <Phone className="h-7 w-7" />,
    title: "טלפון",
    content: "052-8126653",
    href: "tel:+972528126653",
    color: "text-primary",
    bg: "from-primary/10 to-primary/5",
  },
  {
    icon: <MessageCircle className="h-7 w-7" />,
    title: "ווטסאפ משרד",
    content: "שלחו הודעה מהירה",
    href: "https://wa.me/972528126653",
    color: "text-green-600",
    bg: "from-green-500/10 to-green-500/5",
  },
  {
    icon: <Mail className="h-7 w-7" />,
    title: "אימייל",
    content: "info@vaknin-plumbing.co.il",
    href: "mailto:info@vaknin-plumbing.co.il",
    color: "text-blue-600",
    bg: "from-blue-500/10 to-blue-500/5",
  },
  {
    icon: <MapPin className="h-7 w-7" />,
    title: "אזור שירות",
    content: "תל אביב והמרכז",
    href: null,
    color: "text-accent",
    bg: "from-accent/10 to-accent/5",
  },
];

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", phone: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-[linear-gradient(180deg,#E6ECF2_0%,#EFF3F7_340px,#F8FAFC_620px)] pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,.95),rgba(255,255,255,0))]" />
      <div className="relative mx-auto max-w-[1240px] px-5 md:px-7">
        <div className="mx-auto max-w-3xl pb-12 pt-12 text-center md:pb-16 md:pt-16">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13.5px] font-bold text-water shadow-[0_10px_24px_-18px_rgba(11,31,58,.5)]">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#22c55e]" />
            זמינים עבורכם
          </span>
          <h2 className="font-heading text-[clamp(2.1rem,4.6vw,4rem)] font-black leading-[1.05] tracking-[-0.02em] text-ink">
            צרו קשר לקבלת <span className="text-copper">הצעת מחיר</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[60ch] text-[1.06rem] leading-[1.75] text-[#334155] md:text-[1.18rem]">
            צריכים ייעוץ, אבחון או הצעת מחיר? פנו אלינו באחת הדרכים הנוחות לכם,
            ונחזור אליכם בהקדם עם מענה מקצועי וברור.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-8">
          <div className="overflow-hidden rounded-[28px] bg-ink text-white shadow-[0_30px_60px_-36px_rgba(11,31,58,.7)] lg:col-span-2">
            <ul>
              {contactCards.map((item, idx) => (
                <li key={idx} className="flex items-center gap-4 border-b border-white/10 px-6 py-5 last:border-b-0 md:px-7 md:py-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/[.07] text-copper-light [&_svg]:h-[22px] [&_svg]:w-[22px]" aria-hidden="true">
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-semibold text-[#B9C8DA]">{item.title}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="block break-words font-heading text-[19px] font-black text-white no-underline transition-colors hover:text-copper-light"
                      >
                        {item.content}
                      </a>
                    ) : (
                      <p className="font-heading text-[19px] font-black text-white">{item.content}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="flex h-full flex-col justify-center rounded-[28px] border border-[rgba(11,31,58,.08)] bg-white p-7 shadow-[0_30px_60px_-44px_rgba(11,31,58,.55)] md:p-11"
            >
              <h3 className="mb-7 font-heading text-[clamp(1.5rem,2.4vw,2rem)] font-black text-ink">
                שלחו פנייה מהירה
              </h3>

              <div className="space-y-5">
                <div>
                  <label htmlFor="cf-name" className="mb-2 block text-[15px] font-bold text-ink">שם מלא</label>
                  <input
                    id="cf-name"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-2xl border border-[rgba(11,31,58,.12)] bg-[#F7F9FB] px-5 py-4 text-base text-ink transition-[border-color,box-shadow] placeholder:text-steel-2 focus:border-copper focus:bg-white focus:outline-none focus:ring-4 focus:ring-copper/15"
                    placeholder="הקלידו את שמכם המלא"
                  />
                </div>
                <div>
                  <label htmlFor="cf-phone" className="mb-2 block text-[15px] font-bold text-ink">מספר טלפון</label>
                  <input
                    id="cf-phone"
                    type="tel"
                    required
                    maxLength={20}
                    autoComplete="tel"
                    inputMode="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full rounded-2xl border border-[rgba(11,31,58,.12)] bg-[#F7F9FB] px-5 py-4 text-base text-ink transition-[border-color,box-shadow] placeholder:text-steel-2 focus:border-copper focus:bg-white focus:outline-none focus:ring-4 focus:ring-copper/15 text-right"
                    placeholder="למשל: 052-8126653"
                    dir="ltr"
                  />
                </div>
                <div>
                  <label htmlFor="cf-msg" className="mb-2 block text-[15px] font-bold text-ink">הודעה (אופציונלי)</label>
                  <textarea
                    id="cf-msg"
                    maxLength={1000}
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-2xl border border-[rgba(11,31,58,.12)] bg-[#F7F9FB] px-5 py-4 text-base text-ink transition-[border-color,box-shadow] placeholder:text-steel-2 focus:border-copper focus:bg-white focus:outline-none focus:ring-4 focus:ring-copper/15 resize-none"
                    placeholder="תארו בקצרה את הבעיה או ציינו פרטים נוספים..."
                  />
                </div>
              </div>

              <div aria-live="polite">
                {status === "success" && (
                  <div className="mt-6 rounded-2xl border border-green-200 bg-green-50 px-5 py-4 text-center font-medium text-green-700">
                    ✅ ההודעה נשלחה בהצלחה! נחזור אליכם בהקדם.
                  </div>
                )}

                {status === "error" && (
                  <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-center font-medium text-red-700">
                    ❌ שגיאה בשליחה. נסו שוב או{" "}
                    <a href="https://wa.me/972528126653" target="_blank" rel="noopener noreferrer" className="underline">
                      פנו בוואטסאפ
                    </a>
                    .
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                className="btn btn-call btn-lg mt-7 w-full disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
                {status === "loading" ? "שולח..." : status === "success" ? "נשלח בהצלחה ✓" : "שליחת הפנייה"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
