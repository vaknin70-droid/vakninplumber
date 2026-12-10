import kobiTrench from "@/assets/gallery/kobi work.jpeg";
import kobiExcavator from "@/assets/gallery/kobiwork.jpeg";
import parkingJob from "@/assets/parking-job.jpg";
import machineImg from "@/assets/gallery/machine.webp";
import pipeImg from "@/assets/gallery/pipevakpluming.webp";

const images = [
  { src: kobiTrench,    alt: "חפירת תשתיות ביוב עמוקות",          label: "עבודות תשתית" },
  { src: parkingJob,    alt: "עבודות אינסטלציה מורכבות",            label: "פתיחת סתימות" },
  { src: machineImg,    alt: "ציוד מכני מתקדם בעבודות תשתית",       label: "ציוד מקצועי" },
  { src: kobiExcavator, alt: "עבודות פיתוח עם ציוד הנדסי",          label: "פרויקטי תשתית" },
  { src: pipeImg,       alt: "צנרת ואקנין אינסטלציה",               label: "עבודות צנרת" },
];

const GallerySection = () => {
  return (
    <section id="gallery" className="bg-[#f8fafc] py-20">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 flex flex-col gap-10">

        <div className="text-center flex flex-col gap-3 items-center">
          <h2 className="font-heading font-bold text-3xl md:text-[36px] leading-[40px] tracking-[-0.72px] text-[#0f2757]">
            העבודות שלנו
          </h2>
          <p className="text-lg leading-[28px] text-[#676f7e] max-w-[500px]">
            צפו בדוגמאות מפרויקטי האינסטלציה המקצועיים שלנו.
          </p>
        </div>

        {/* Bento Grid — 2 rows, 5 images */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-3 md:gap-4" style={{gridTemplateRows: "240px 240px"}}>

          {/* [0] Large — col 1-5, rows 1-2 (full height) */}
          <div className="col-span-2 md:col-span-5 md:row-span-2 relative rounded-2xl overflow-hidden group cursor-pointer">
            <img src={images[0].src.src || images[0].src} alt={images[0].alt}
              className="w-full h-[220px] md:h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f2757]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="absolute bottom-4 right-4 bg-white/90 text-[#0f2757] text-xs font-bold px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm shadow-sm">
              {images[0].label}
            </span>
          </div>

          {/* [1] Top-mid — col 6-9, row 1 */}
          <div className="col-span-1 md:col-span-4 relative rounded-2xl overflow-hidden group cursor-pointer">
            <img src={images[1].src.src || images[1].src} alt={images[1].alt}
              className="w-full h-[140px] md:h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f2757]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="absolute bottom-3 right-3 bg-white/90 text-[#0f2757] text-xs font-bold px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm shadow-sm">
              {images[1].label}
            </span>
          </div>

          {/* [2] Top-right — col 10-12, row 1 */}
          <div className="col-span-1 md:col-span-3 relative rounded-2xl overflow-hidden group cursor-pointer">
            <img src={images[2].src.src || images[2].src} alt={images[2].alt}
              className="w-full h-[140px] md:h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f2757]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="absolute bottom-3 right-3 bg-white/90 text-[#0f2757] text-xs font-bold px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm shadow-sm">
              {images[2].label}
            </span>
          </div>

          {/* [3] Bottom-mid — col 6-9, row 2 */}
          <div className="col-span-1 md:col-span-4 relative rounded-2xl overflow-hidden group cursor-pointer">
            <img src={images[3].src.src || images[3].src} alt={images[3].alt}
              className="w-full h-[140px] md:h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f2757]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="absolute bottom-3 right-3 bg-white/90 text-[#0f2757] text-xs font-bold px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm shadow-sm">
              {images[3].label}
            </span>
          </div>

          {/* [4] Bottom-right — col 10-12, row 2 */}
          <div className="col-span-1 md:col-span-3 relative rounded-2xl overflow-hidden group cursor-pointer">
            <img src={images[4].src.src || images[4].src} alt={images[4].alt}
              className="w-full h-[140px] md:h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f2757]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="absolute bottom-3 right-3 bg-white/90 text-[#0f2757] text-xs font-bold px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm shadow-sm">
              {images[4].label}
            </span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default GallerySection;
