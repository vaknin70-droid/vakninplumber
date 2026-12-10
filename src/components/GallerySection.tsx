import kobiTrench from "@/assets/gallery/kobi work.jpeg";
import kobiExcavator from "@/assets/gallery/kobiwork.jpeg";
import parkingJob from "@/assets/parking-job.jpg";
import machineImg from "@/assets/gallery/machine.webp";
import pipeImg from "@/assets/gallery/pipevakpluming.webp";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionHead from "@/components/brand/SectionHead";

const images = [
  { src: kobiTrench,    alt: "חפירת תשתיות ביוב עמוקות",          label: "עבודות תשתית" },
  { src: parkingJob,    alt: "עבודות אינסטלציה מורכבות",            label: "פתיחת סתימות" },
  { src: machineImg,    alt: "ציוד מכני מתקדם בעבודות תשתית",       label: "ציוד מקצועי" },
  { src: kobiExcavator, alt: "עבודות פיתוח עם ציוד הנדסי",          label: "פרויקטי תשתית" },
  { src: pipeImg,       alt: "צנרת ואקנין אינסטלציה",               label: "עבודות צנרת" },
];

// asymmetric "contact sheet" placement (desktop 12-col)
const layout = [
  "md:col-span-5 md:row-span-2 aspect-[4/5] md:aspect-auto",
  "md:col-span-4 aspect-[4/3] md:aspect-auto",
  "md:col-span-3 aspect-[3/4] md:aspect-auto",
  "md:col-span-3 aspect-[3/4] md:aspect-auto",
  "md:col-span-4 aspect-[4/3] md:aspect-auto",
];

/** Real job photos, revealed like water rising behind glass. Labels always visible (no hover-only info). */
const GallerySection = () => {
  const ref = useScrollReveal(0.15);
  return (
    <section ref={ref as React.RefObject<HTMLElement>} id="gallery" className="on-dark relative bg-ink py-[clamp(4rem,9vw,8rem)]">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-12 px-5 md:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHead
            index="05"
            title={<span className="text-white">העבודות שלנו</span>}
            lead={<p className="text-white/75">צפו בדוגמאות מפרויקטי האינסטלציה המקצועיים שלנו.</p>}
          />
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4 md:[grid-template-rows:300px_300px]">
          {images.map((img, i) => (
            <figure
              key={img.label}
              className={`reveal reveal-mask group relative m-0 overflow-hidden rounded-[14px] bg-ink-2 ${layout[i]} ${i === 0 ? "col-span-2" : ""}`}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <img
                src={img.src.src || img.src}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${i === 2 || i === 4 ? "object-top" : ""}`}
              />
              <figcaption className="absolute bottom-3 right-3 flex items-center gap-2 rounded-md bg-ink/85 px-3 py-1.5 text-[13px] font-bold text-white backdrop-blur-sm">
                <span className="text-copper-light tabular-nums" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                {img.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
