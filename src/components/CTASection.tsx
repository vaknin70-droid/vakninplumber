import { Phone, MessageCircle } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

/**
 * Closing CTA — the page's pipe ends in a faucet; a single drop falls
 * toward the call button. Dark, quiet, one decision.
 */
const CTASection = () => {
  const ref = useScrollReveal(0.1);

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="on-dark relative overflow-hidden bg-ink py-[clamp(4.5rem,10vw,9rem)]" aria-labelledby="cta-title">
      <div aria-hidden="true" className="bp-grid-dark absolute inset-0" />

      {/* faucet at the end of the line */}
      <svg aria-hidden="true" viewBox="0 0 220 260" className="cta-faucet absolute top-0 hidden h-[260px] w-[220px] md:block" style={{ insetInlineStart: "max(8px, calc((100vw - 1280px)/2 - 96px))" }}>
        <path d="M44 0v70q0 18 18 18h70q22 0 22 22v18" stroke="#C9CED6" strokeWidth="14" fill="none" strokeLinecap="round" />
        <path d="M44 0v70q0 18 18 18h70q22 0 22 22v18" stroke="#7DD3FC" strokeWidth="6" fill="none" strokeLinecap="round" opacity=".7" />
        <rect x="126" y="122" width="56" height="12" rx="3" fill="#B4532A" />
        <rect x="96" y="70" width="22" height="34" rx="4" fill="#9A4422" />
        <path className="cta-drop" d="M154 160c0 7-4 11-8 11s-8-4-8-11 8-16 8-16 8 9 8 16z" fill="#7DD3FC" />
      </svg>

      <div className="relative mx-auto flex max-w-[1080px] flex-col items-start gap-8 px-5 md:px-6 md:pr-[clamp(1.5rem,14vw,12rem)]">
        <span className="reveal reveal-fade inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-[13.5px] font-bold text-copper-light">
          <span className="h-2 w-2 rounded-full bg-copper-light" aria-hidden="true" />
          שירות אישי, עבודה מדויקת ופתרונות שמחזיקים לאורך זמן
        </span>

        <h2 id="cta-title" className="reveal reveal-up font-heading text-[clamp(2.3rem,6vw,4.6rem)] font-black leading-[1] tracking-[-0.02em] text-white">
          רוצים פתרון מדויק, <span className="text-copper-light">נקי ומסודר באמת?</span>
        </h2>

        <p className="reveal reveal-fade max-w-[60ch] text-[1.0625rem] leading-[1.75] text-white/75 md:text-lg">
          דברו איתנו לייעוץ ראשוני, אבחון מסודר והצעת מחיר ברורה לעבודת אינסטלציה שמבוססת על ניסיון, טכנולוגיות מתקדמות ושימוש במותגים המובילים בשוק.
        </p>

        <ol className="reveal reveal-up grid w-full grid-cols-1 border-y border-white/15 sm:grid-cols-3">
          {[
            { label: "אבחון", text: "מבינים את הבעיה לפני שמתחילים לעבוד" },
            { label: "שקיפות", text: "הסבר ברור על הפתרון, החומרים והשלבים" },
            { label: "ביצוע", text: "עבודה נקייה עם גימור שמרגיש מקצועי" },
          ].map((item, i) => (
            <li key={item.label} className="flex flex-col gap-1 py-5 sm:px-5 sm:first:pr-0 sm:[&:not(:last-child)]:border-l sm:border-white/15 border-b border-white/10 last:border-b-0 sm:border-b-0">
              <span className="flex items-center gap-2 font-heading text-[1.2rem] font-black text-white">
                <span className="text-[13px] font-body tabular-nums tracking-[.14em] text-copper-light" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                {item.label}
              </span>
              <span className="text-[15px] leading-snug text-white/70">{item.text}</span>
            </li>
          ))}
        </ol>

        <div className="reveal reveal-up flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a href="tel:052-8126653" className="btn btn-call btn-lg">
            <Phone className="h-5 w-5" aria-hidden="true" />
            <span>התקשרו עכשיו</span>
          </a>
          <a href="https://wa.me/972528126653" target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-lg">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            <span>שלחו וואטסאפ</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
