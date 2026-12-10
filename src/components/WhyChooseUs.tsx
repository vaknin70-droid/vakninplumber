import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionHead from "@/components/brand/SectionHead";

const benefits = [
  { title: "אחריות מלאה", description: "עבודה איכותית עם חומרים מהמותגים המובילים." },
  { title: "מחיר הוגן", description: "הצעת מחיר שקופה והסבר ברור לפני שמתחילים." },
  { title: "ציוד מתקדם", description: "טכנולוגיות וכלים מקצועיים לאבחון ולביצוע מדויק." },
  { title: "שירות מסודר", description: "מענה מהיר, תיאום ברור ועמידה בהתחייבויות." },
  { title: "ניסיון מוכח", description: "שנים של עבודת שטח, פתרונות מורכבים ולקוחות חוזרים." },
];

/**
 * "Pressure line": a pipe crossing five valves. When the section enters view
 * water runs through the line and each valve opens in turn.
 */
const WhyChooseUs = () => {
  const ref = useScrollReveal(0.2);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="why-us"
      className="on-dark relative overflow-hidden bg-ink py-[clamp(4rem,9vw,8rem)] text-white"
    >
      <div aria-hidden="true" className="bp-grid-dark absolute inset-0 opacity-60" />
      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-14 px-5 md:px-6">
        <SectionHead
          index="02"
          title={<span className="text-white">למה לקוחות מרגישים בטוחים לבחור בנו</span>}
          lead={<p className="text-white/75">כי אינסטלציה טובה היא לא רק לפתור תקלה, אלא לתת שירות מדויק, נקי ואמין מהשיחה הראשונה.</p>}
        />

        <div className="pressure-line reveal">
          {/* the pipe (desktop: horizontal, mobile: vertical) */}
          <div aria-hidden="true" className="pressure-line__pipe"><span /></div>
          <ol className="relative grid grid-cols-1 md:grid-cols-5">
            {benefits.map((b, idx) => (
              <li key={b.title} className="pressure-line__item" style={{ ["--i" as string]: idx }}>
                <span aria-hidden="true" className="valve">
                  <svg viewBox="0 0 40 40" className="h-full w-full">
                    <circle cx="20" cy="20" r="17" fill="#132C52" stroke="#E7A37A" strokeWidth="2" />
                    <g className="valve__handle" stroke="#E7A37A" strokeWidth="3" strokeLinecap="round">
                      <path d="M9 20h22" />
                    </g>
                    <circle cx="20" cy="20" r="3.5" fill="#E7A37A" />
                  </svg>
                </span>
                <span className="text-[13px] font-bold tabular-nums tracking-[.14em] text-copper-light" aria-hidden="true">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="font-heading text-[1.35rem] font-black leading-tight text-white">{b.title}</h3>
                <p className="text-[15px] leading-[1.65] text-white/70">{b.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
