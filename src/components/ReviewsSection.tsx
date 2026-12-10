import { Star, Quote } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const GoogleLogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const reviews = [
  {
    name: "אופיר ישר",
    text: "ממליצה בחום על ואקנין אינסטלציה! שירות מקצועי, אמין ואדיב, עם יחס אישי וסבלני. אפשר להרגיש שמדובר בבעל מקצוע רציני שאכפת לו מהלקוחות ונותן שירות ברמה גבוהה. ממליצה מאוד לכל מי שמחפש אינסטלטור לסמוך עליו.",
    rating: 5,
    avatar: "א"
  },
  {
    name: "לי",
    text: "ממליצה בחום על ואקנין אינסטלציה! איש מקצוע אמין, הגיע בזמן, ישר והגון. פתר את הבעיה במקצועיות רבה וגבה מחיר הוגן לחלוטין. מעבר לזה, הוא פשוט אדם נעים ושירותי. כיף שיש אנשי מקצוע כאלה!",
    rating: 5,
    avatar: "ל"
  },
  {
    name: "אברהם",
    text: "מקצועי מאוד עם ניסיון רב שנים. עובד נקי, מסודר וברמה גבוהה מאוד. שירות אמין ואדיב — ממליץ בחום!",
    rating: 5,
    avatar: "א"
  },
];

const ReviewsSection = () => {
  const ref = useScrollReveal(0.08);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="reviews"
      className="relative py-20 md:py-28 px-6 md:px-8 overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #f0f4fc 0%, #e8eef8 40%, #f1f5f9 100%)",
      }}
    >
      {/* Decorative background blobs */}
      <div
        className="absolute top-[-80px] left-[-80px] w-[320px] h-[320px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(17,98,212,0.07) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-[-60px] right-[-60px] w-[260px] h-[260px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(238,75,43,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-[1100px] mx-auto flex flex-col gap-12 md:gap-16 items-center relative z-10">

        <div className="text-center flex flex-col gap-3 items-center max-w-[600px]">
          <div className="reveal reveal-fade stagger-1 section-divider mb-1" />
          <h2 className="reveal reveal-up stagger-2 font-heading font-black text-3xl md:text-[42px] leading-tight tracking-[-0.84px] text-[#0f2757]">
            מה הלקוחות אומרים
          </h2>
          <div className="reveal reveal-fade stagger-3 flex items-center justify-center gap-2">
            <p className="text-[16px] md:text-[18px] leading-[28px] text-[#676f7e]">
              המלצות אמיתיות מלקוחות מרוצים.
            </p>
            <div className="flex items-center gap-1.5 bg-[#FFF8E1] border border-[#FFC107]/30 rounded-full px-3 py-1 shrink-0">
              <GoogleLogo />
              <span className="text-xs font-bold text-[#B8860B]">4.9 בגוגל</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-6 w-full max-w-[1060px]">
          {reviews.map((review, i) => (
            <div
              key={i}
              className={`review-card reveal reveal-scale stagger-${i + 1} relative bg-white border border-[#e2e8f0] rounded-2xl p-6 md:p-8 flex flex-col gap-4 shadow-[0_4px_20px_0_rgba(15,39,87,0.07)] group`}
            >
              {/* Quote icon */}
              <Quote
                className="absolute left-5 top-5 w-10 h-10 transition-all duration-300 group-hover:scale-110"
                style={{ color: "rgba(17,98,212,0.08)" }}
              />

              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 transition-transform duration-200"
                    style={{
                      color: "#ffc107",
                      fill: "#ffc107",
                      transitionDelay: `${j * 40}ms`,
                    }}
                  />
                ))}
              </div>

              <p className="text-[14px] md:text-[15px] leading-[24px] text-[#1f242e]/80 text-right flex-1">
                "{review.text}"
              </p>

              {/* Separator */}
              <div className="h-px bg-[#e2e8f0]" />

              {/* Avatar + name + Google logo */}
              <div className="flex gap-3 items-center justify-start">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-[15px] text-white shrink-0 shadow-[0_4px_12px_rgba(17,98,212,0.3)] transition-transform duration-300 group-hover:scale-110"
                  style={{ background: "linear-gradient(135deg, #1162d4, #3b82f6)" }}
                >
                  {review.avatar}
                </div>
                <span className="font-heading font-bold text-[14px] text-[#0f2757] flex-1">
                  {review.name}
                </span>
                <div className="opacity-50">
                  <GoogleLogo />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
