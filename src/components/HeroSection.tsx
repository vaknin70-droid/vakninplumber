import { Phone, MessageCircle, ArrowUpLeft } from "lucide-react";

/**
 * Hero — "the drawing". Real cutout of Kobi standing inside an engineering
 * drawing frame (ring, crosshair, dimension line). Spec tags on leader lines
 * link to the technology pages. Text is never hidden at load (LCP-safe).
 */
const specTags = [
  { label: "צילום קווי ביוב וצנרת", href: "/technology/sewer-camera", y: 22 },
  { label: "טכנולוגיית סמארט כבל לצנרת", href: "/technology/smart-cable", y: 48 },
  { label: "פתרונות PPR איכותיים", href: "/technology/ppr-solutions", y: 74 },
];

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-paper" aria-labelledby="hero-title">
      {/* drafting grid, fading out toward the text side */}
      <div
        aria-hidden="true"
        className="bp-grid absolute inset-0"
        style={{ maskImage: "linear-gradient(to left, transparent 15%, #000 70%)", WebkitMaskImage: "linear-gradient(to left, transparent 15%, #000 70%)" }}
      />

      <div className="relative mx-auto grid max-w-[1320px] items-end gap-6 px-5 pt-10 md:px-6 md:pt-14 lg:min-h-[min(calc(100svh-68px),860px)] lg:grid-cols-12 lg:gap-8 lg:pt-0">
        {/* ── Copy ── */}
        <div className="flex flex-col gap-6 pb-2 lg:col-span-7 lg:self-center lg:pb-16">
          <h1 id="hero-title" className="font-heading font-black text-ink leading-[.92] tracking-[-0.02em] text-[clamp(2.9rem,11vw,6.4rem)]">
            <span className="block">אינסטלציה</span>
            <span className="block">שנגמרת</span>
            <span className="relative inline-block pb-[.12em]">
              בפעם הראשונה
              {/* copper pipe underline with a coupling, drawn on load */}
              <svg
                aria-hidden="true"
                viewBox="0 0 600 24"
                preserveAspectRatio="none"
                className="hero-underline absolute -bottom-[.06em] right-0 h-[.2em] w-full"
              >
                <path d="M596 12H4" stroke="var(--color-copper)" strokeWidth="9" strokeLinecap="round" fill="none" />
                <rect x="380" y="3" width="26" height="18" rx="3" fill="var(--color-copper-deep)" />
              </svg>
            </span>
          </h1>

          <p className="max-w-[34ch] text-[1.125rem] leading-[1.65] text-[#334155] md:text-[1.3rem]">
            מגיעים מהר, עובדים נקי — ומסיימים את העבודה בפעם הראשונה. ואקנין אינסטלציה — מקצועיות, שקיפות ושקט נפשי מהרגע הראשון.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="tel:052-8126653" className="btn btn-call btn-lg">
              <Phone className="h-5 w-5" aria-hidden="true" />
              <span>התקשרו עכשיו</span>
            </a>
            <a href="https://wa.me/972528126653" target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-lg">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>שלחו וואטסאפ</span>
            </a>
          </div>

          <p className="max-w-[52ch] border-t border-[rgba(11,31,58,.14)] pt-5 text-[15.5px] leading-[1.7] text-steel">
            ייעוץ ראשוני ברור, עבודה נקייה בשטח ושימוש בחומרים ואביזרים של מותגים מובילים כדי לתת פתרון שמחזיקה לאורך זמן.
          </p>
        </div>

        {/* ── Figure: Kobi inside the drawing frame ── */}
        <div className="relative mx-auto h-[420px] w-full max-w-[420px] sm:h-[520px] lg:col-span-5 lg:mx-0 lg:h-[min(760px,calc(100svh-68px))] lg:max-w-none">
          <svg aria-hidden="true" viewBox="0 0 400 700" preserveAspectRatio="xMidYMax meet" className="absolute inset-0 h-full w-full">
            <g fill="none" stroke="var(--color-ink)" strokeOpacity=".22" strokeWidth="1">
              <circle cx="200" cy="330" r="178" />
              <circle cx="200" cy="330" r="132" strokeDasharray="3 6" />
              <path d="M200 120v420M8 330h384" />
            </g>
            {/* dimension line */}
            <g stroke="var(--color-copper-deep)" strokeWidth="1.2" fill="none">
              <path d="M386 92v600" />
              <path d="M378 92h16M378 692h16" />
              <path d="M386 92l-4 10M386 92l4 10M386 692l-4-10M386 692l4-10" />
            </g>
            {/* water level line at the feet */}
            <path d="M0 694h400" stroke="var(--color-ink)" strokeOpacity=".35" strokeWidth="1.5" />
          </svg>

          <picture>
            <source media="(max-width: 767px)" srcSet="/kobi-portrait-sm.webp" type="image/webp" />
            <img
              src="/kobi-portrait.webp"
              alt="קובי ואקנין"
              width={530}
              height={1439}
              {...({ fetchpriority: "high" } as Record<string, string>)}
              decoding="async"
              className="absolute bottom-[6px] left-1/2 h-[96%] w-auto max-w-none -translate-x-1/2 select-none"
            />
          </picture>

          {/* spec tags on leader lines (desktop) */}
          <ul className="absolute inset-0 hidden lg:block" aria-label="ציוד וטכנולוגיה">
            {specTags.map((t, i) => (
              <li key={t.href} className="absolute left-0 flex flex-row-reverse items-center" style={{ top: `${t.y}%` }}>
                <a
                  href={t.href}
                  className="group flex items-center gap-2 rounded-md border border-[rgba(11,31,58,.16)] bg-white/90 px-3 py-2 text-[14px] font-bold text-ink no-underline shadow-draft backdrop-blur transition-colors hover:border-copper hover:text-copper-deep"
                  style={{ animationDelay: `${300 + i * 120}ms` }}
                >
                  <ArrowUpLeft className="h-4 w-4 text-copper transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  {t.label}
                </a>
                <span aria-hidden="true" className="block h-px w-[clamp(24px,5vw,70px)] bg-[rgba(11,31,58,.35)]" />
                <span aria-hidden="true" className="block h-2 w-2 -mr-1 rounded-full border-2 border-copper bg-paper" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
