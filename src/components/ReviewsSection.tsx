import { Star } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionHead from "@/components/brand/SectionHead";

const GoogleLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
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

const Stars = () => (
  <div className="flex gap-0.5" role="img" aria-label="5 מתוך 5 כוכבים">
    {Array.from({ length: 5 }).map((_, j) => (
      <Star key={j} className="h-4 w-4" style={{ color: "#E8A317", fill: "#E8A317" }} aria-hidden="true" />
    ))}
  </div>
);

const Author = ({ r }: { r: (typeof reviews)[number] }) => (
  <figcaption className="flex items-center gap-3">
    <span className="grid h-10 w-10 place-items-center rounded-full bg-ink font-heading text-[15px] font-bold text-white" aria-hidden="true">
      {r.avatar}
    </span>
    <span className="font-heading text-[15px] font-bold text-ink">{r.name}</span>
    <GoogleLogo className="mr-auto h-5 w-5 opacity-70" />
  </figcaption>
);

/** Editorial testimonials: one pull-quote, two supporting notes. Real Google reviews only. */
const ReviewsSection = () => {
  const ref = useScrollReveal(0.08);
  const [lead, ...rest] = reviews;

  return (
    <section ref={ref as React.RefObject<HTMLElement>} id="reviews" className="relative bg-paper py-[clamp(4rem,9vw,8rem)]">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12 px-5 md:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHead
            index="06"
            title="מה הלקוחות אומרים"
            lead={<p>המלצות אמיתיות מלקוחות מרוצים.</p>}
          />
          <div className="flex items-center gap-3 self-start rounded-md border border-[rgba(11,31,58,.14)] bg-white px-4 py-3 md:self-auto">
            <GoogleLogo className="h-7 w-7" />
            <span className="font-heading text-[1.25rem] font-black text-ink">4.9 בגוגל</span>
            <Stars />
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <figure className="reveal reveal-up relative m-0 flex flex-col justify-between gap-8 rounded-[14px] bg-white p-8 md:p-12 lg:col-span-7">
            <span aria-hidden="true" className="pointer-events-none absolute -top-6 right-8 font-heading text-[8rem] leading-none text-copper">״</span>
            <div className="flex flex-col gap-5 pt-6">
              <Stars />
              <blockquote className="m-0 font-heading text-[1.4rem] font-bold leading-[1.45] text-ink md:text-[1.75rem]">
                "{lead.text}"
              </blockquote>
            </div>
            <Author r={lead} />
          </figure>

          <div className="grid gap-5 lg:col-span-5">
            {rest.map((review, i) => (
              <figure key={i} className={`reveal reveal-up stagger-${i + 2} m-0 flex flex-col gap-5 rounded-[14px] border border-[rgba(11,31,58,.12)] bg-white/70 p-7`}>
                <Stars />
                <blockquote className="m-0 text-[1.0625rem] leading-[1.7] text-[#1F2937]">"{review.text}"</blockquote>
                <Author r={review} />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
