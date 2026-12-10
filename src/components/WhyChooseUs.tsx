import checkIcon from "@/assets/check.webp";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const benefits = [
  { title: "אחריות מלאה", description: "עבודה איכותית עם חומרים מהמותגים המובילים." },
  { title: "מחיר הוגן", description: "הצעת מחיר שקופה והסבר ברור לפני שמתחילים." },
  { title: "ציוד מתקדם", description: "טכנולוגיות וכלים מקצועיים לאבחון ולביצוע מדויק." },
  { title: "שירות מסודר", description: "מענה מהיר, תיאום ברור ועמידה בהתחייבויות." },
  { title: "ניסיון מוכח", description: "שנים של עבודת שטח, פתרונות מורכבים ולקוחות חוזרים." },
];

const WhyChooseUs = () => {
  const ref = useScrollReveal();

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="why-us"
      className="relative bg-white py-16 md:py-28 px-6 md:px-16 lg:px-[320px] flex flex-col gap-12 md:gap-[72px] items-center overflow-hidden"
    >
      {/* Subtle background decoration */}
      <div
        className="absolute top-0 left-0 right-0 h-1 pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent, rgba(17,98,212,0.15), transparent)" }}
      />

      <div className="text-center flex flex-col gap-4 items-center max-w-[700px]">
        <div className="reveal reveal-fade stagger-1 section-divider mb-1" />
        <h2 className="reveal reveal-up stagger-2 font-heading font-black text-2xl md:text-[40px] leading-tight tracking-[-0.8px] text-[#0f2757]">
          למה לקוחות מרגישים בטוחים לבחור בנו
        </h2>
        <p className="reveal reveal-fade stagger-3 text-[16px] md:text-[18px] leading-[28px] text-[#676f7e]">
          כי אינסטלציה טובה היא לא רק לפתור תקלה, אלא לתת שירות מדויק, נקי ואמין מהשיחה הראשונה.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 md:gap-10 lg:gap-14 w-full max-w-[1100px]">
        {benefits.map((b, idx) => (
          <div
            key={b.title}
            className={`reveal reveal-scale stagger-${idx + 1} touch-card flex flex-col gap-4 items-center text-center group relative`}
          >
            {/* Hover background pill */}
            <div className="absolute inset-[-12px] rounded-[24px] bg-[#f0f6ff] opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none" />

            <div className="relative w-[100px] h-[100px] md:w-[130px] md:h-[130px] flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-1">
              <img
                src={checkIcon.src || checkIcon}
                alt=""
                className="w-full h-full object-contain drop-shadow-md"
              />
            </div>
            <div className="relative flex flex-col gap-1 md:gap-2">
              <h3 className="font-heading font-black text-base md:text-[18px] leading-[24px] tracking-[-0.32px] text-[#0f2757]">
                {b.title}
              </h3>
              <p className="text-[13px] md:text-[14px] leading-[20px] text-[#676f7e] max-w-[200px]">
                {b.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;




