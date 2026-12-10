import { useCallback, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import smartCableImg from "@/assets/picote.webp";
import cameraImg from "@/assets/technology/ddssd.webp";
import drainImg from "@/assets/technology/3.webp";
import pprImg from "@/assets/technology/4.webp";
import SectionHead from "@/components/brand/SectionHead";
import PipeStory from "@/components/brand/PipeStory";

// Ordered as the story plays: see → clear → flush → rebuild
const features = [
  { title: "צילום קווי ביוב וצנרת", img: cameraImg, href: "/technology/sewer-camera" },
  { title: "טכנולוגיית סמארט כבל לצנרת", img: smartCableImg, href: "/technology/smart-cable" },
  { title: "ציוד פתיחת סתימות מקצועי", img: drainImg, href: "/technology/drain-equipment" },
  { title: "פתרונות PPR איכותיים", img: pprImg, href: "/technology/ppr-solutions" },
];

const PrecisionSection = () => {
  const [stage, setStage] = useState(0);
  const scrubRef = useRef<HTMLDivElement>(null);
  const onStage = useCallback((s: number) => setStage(s), []);

  return (
    <section className="relative bg-white" aria-labelledby="precision-title">
      {/* tall track: the drawing stays pinned while the story scrubs (desktop) */}
      <div ref={scrubRef} className="precision-track mx-auto max-w-[1280px] px-5 py-[clamp(4rem,9vw,8rem)] md:px-6">
        <div className="precision-pin grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="flex flex-col gap-8 lg:col-span-5">
            <SectionHead
              index="04"
              id="precision-title"
              title={
                <>
                  <span>פחות ניחושים, </span>
                  <span>יותר דיוק</span>
                </>
              }
              lead={
                <>
                  <p>הציוד המתקדם שלנו מאפשר לנו לראות מה שאחרים רק מנחשים,</p>
                  <p>ולטפל בבעיה מהשורש במינימום הרס.</p>
                </>
              }
            />

            <ol className="flex flex-col border-t border-[rgba(11,31,58,.14)]">
              {features.map((feat, idx) => (
                <li key={feat.href}>
                  <a
                    href={feat.href}
                    aria-label={feat.title}
                    className={`tech-row group ${stage === idx ? "is-active" : ""}`}
                  >
                    <span className="text-[13px] font-bold tabular-nums tracking-[.14em] text-steel" aria-hidden="true">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 font-heading text-[1.2rem] font-black leading-tight text-ink md:text-[1.35rem]">
                      {feat.title}
                    </span>
                    <img
                      src={feat.img.src || feat.img}
                      alt={feat.title}
                      loading="lazy"
                      className="h-16 w-16 object-contain transition-transform duration-500 group-hover:scale-110 md:h-20 md:w-20"
                    />
                    <ArrowLeft className="h-5 w-5 shrink-0 text-copper transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-7">
            <div>
              <div className="rounded-[14px] border border-[rgba(11,31,58,.14)] bg-white p-4 md:p-8">
                <PipeStory onStage={onStage} scrubTarget={scrubRef} />
                {/* progress ticks, synced to the list */}
                <div className="mt-4 grid grid-cols-4 gap-2" aria-hidden="true">
                  {features.map((f, i) => (
                    <span key={f.href} className={`h-1 rounded-full transition-colors duration-300 ${i <= stage ? "bg-water" : "bg-[rgba(11,31,58,.12)]"}`} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrecisionSection;
