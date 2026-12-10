import { Phone, MessageCircle } from "lucide-react";

const LeadCaptureBlock = () => (
  <section className="relative my-4 overflow-hidden rounded-[28px] bg-ink px-6 py-10 text-center text-white md:px-12 md:py-14">
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-[url('/media/pipe-poster.webp')] bg-cover bg-[80%_40%] opacity-20 mix-blend-luminosity [mask-image:linear-gradient(90deg,transparent,#000_55%)] -scale-x-100"
    />
    <div aria-hidden="true" className="absolute inset-x-0 -bottom-1/2 h-full bg-[radial-gradient(50%_60%_at_50%_100%,rgba(14,116,144,.45),transparent_70%)]" />
    <div className="relative">
      <h2 className="font-heading text-[clamp(1.7rem,3vw,2.6rem)] font-black leading-tight">
        צריכים עזרה מקצועית?
      </h2>
      <p className="mx-auto mt-3 max-w-lg text-[16.5px] leading-relaxed text-[#B9C8DA]">
        אינסטלטור מוסמך זמין עכשיו. הגעה מהירה, מחירים הוגנים, אחריות על העבודה.
      </p>
      <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
        <a href="tel:+972528126653" className="btn btn-call btn-lg">
          <Phone className="h-5 w-5" aria-hidden="true" />
          התקשרו עכשיו
        </a>
        <a href="https://wa.me/972528126653" target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-lg">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          וואטסאפ
        </a>
      </div>
    </div>
  </section>
);

export default LeadCaptureBlock;
