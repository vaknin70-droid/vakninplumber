import { Phone, MessageCircle, ChevronLeft } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const CTASection = () => {
  const ref = useScrollReveal(0.1);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-20 md:py-28 px-4 md:px-8 flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg,#0b2a61 0%,#132f6f 42%,#1d4fa3 100%)",
        }}
      />

      {/* Animated background blobs */}
      <div
        className="absolute top-[-100px] right-[-60px] w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)",
          animation: "float 6s ease-in-out infinite",
        }}
      />
      <div
        className="absolute bottom-[-80px] left-[-40px] w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(238,75,43,0.18) 0%, transparent 70%)",
          animation: "float 8s ease-in-out infinite",
          animationDelay: "2s",
        }}
      />

      {/* Card */}
      <div className="reveal reveal-scale stagger-1 relative z-10 bg-white/[0.97] backdrop-blur-[4px] border border-[#e2e7e9]/80 rounded-[28px] md:rounded-[40px] shadow-[0_40px_100px_0_rgba(4,16,42,0.4),0_0_0_1px_rgba(255,255,255,0.5)_inset] p-8 md:p-16 max-w-[1024px] w-full flex flex-col gap-6 items-center">

        {/* Top label */}
        <div className="reveal reveal-fade stagger-2 flex items-center gap-2 px-4 py-1.5 bg-[#ee4b2b]/8 border border-[#ee4b2b]/20 rounded-full">
          <span className="w-2 h-2 rounded-full bg-[#ee4b2b] animate-pulse" />
          <span className="text-[13px] font-bold text-[#ee4b2b]">שירות אישי, עבודה מדויקת ופתרונות שמחזיקים לאורך זמן</span>
        </div>

        <h2 className="reveal reveal-up stagger-2 font-heading font-black text-3xl md:text-[52px] leading-[1.05] tracking-[-1px] text-[#0f2757] text-center">
          רוצים פתרון מדויק, <span className="text-[#ee4b2b]">נקי ומסודר באמת?</span>
        </h2>

        <p className="reveal reveal-fade stagger-3 text-[16px] md:text-[18px] leading-[30px] text-[#334155] text-center max-w-[680px]">
          דברו איתנו לייעוץ ראשוני, אבחון מסודר והצעת מחיר ברורה לעבודת אינסטלציה שמבוססת על ניסיון, טכנולוגיות מתקדמות ושימוש במותגים המובילים בשוק.
        </p>

        <div className="reveal reveal-up stagger-4 grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-[768px]">
          {[
            { label: "אבחון", text: "מבינים את הבעיה לפני שמתחילים לעבוד" },
            { label: "שקיפות", text: "הסבר ברור על הפתרון, החומרים והשלבים" },
            { label: "ביצוע", text: "עבודה נקייה עם גימור שמרגיש מקצועי" },
          ].map((item) => (
            <div
              key={item.label}
              className="border border-[#0f2757]/10 rounded-2xl p-4 md:p-5 flex flex-col gap-1.5 items-start bg-[#f8faff] hover:bg-[#eef3ff] transition-colors duration-300 group"
            >
              <span className="text-sm font-bold text-[#ee4b2b] group-hover:scale-105 transition-transform duration-200 inline-block">
                {item.label}
              </span>
              <span className="text-[13px] md:text-sm text-[#0f2757]/70 text-right leading-snug">
                {item.text}
              </span>
            </div>
          ))}
        </div>

        <div className="reveal reveal-up stagger-5 flex flex-col sm:flex-row gap-3 md:gap-4 items-center justify-center w-full pt-1">
          <a
            href="https://wa.me/972528126653"
            target="_blank"
            rel="noopener noreferrer"
            className="touch-card flex items-center gap-2.5 h-14 px-8 border-2 border-[#0f2757]/20 rounded-2xl text-[17px] font-semibold text-[#0f2757] no-underline whitespace-nowrap hover:border-[#0f2757] hover:bg-[#0f2757] hover:text-white hover:shadow-[0_12px_32px_rgba(15,39,87,0.25)] w-full sm:w-auto justify-center"
          >
            <span>שלחו וואטסאפ</span>
            <MessageCircle className="w-4 h-4" />
          </a>
          <a
            href="tel:052-8126653"
            className="touch-card btn-phone-pulse flex items-center gap-2.5 h-14 px-8 bg-[#cc3c1a] hover:bg-[#b83318] rounded-2xl shadow-[0_20px_50px_0_rgba(204,60,26,0.35)] text-[17px] font-bold text-white no-underline whitespace-nowrap hover:shadow-[0_24px_60px_0_rgba(204,60,26,0.5)] w-full sm:w-auto justify-center"
          >
            <span>התקשרו עכשיו</span>
            <Phone className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTASection;


