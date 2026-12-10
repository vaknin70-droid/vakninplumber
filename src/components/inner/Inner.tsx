import type { ReactNode } from "react";
import { Phone, MessageCircle, Plus } from "lucide-react";
import BreadcrumbNav from "@/components/BreadcrumbNav";

/* Shared building blocks for inner pages (service, city, …).
   Same language as the homepage prototype: soft light hero, ink type,
   copper actions, quiet panels — no textures. */

export const InnerHero = ({
  crumbs,
  title,
  intro,
  waLabel = "וואטסאפ",
  visual,
}: {
  crumbs: { label: string; href?: string }[];
  title: string;
  intro: string;
  waLabel?: string;
  visual?: ReactNode;
}) => (
  <section className="relative overflow-hidden bg-[linear-gradient(180deg,#E6ECF2_0%,#EFF3F7_60%,#fff_100%)]">
    <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,.95),rgba(255,255,255,0))]" />
    <div className={`relative mx-auto grid max-w-[1240px] items-center gap-8 px-5 pb-14 pt-8 md:px-7 md:pb-20 md:pt-12 ${visual ? "lg:grid-cols-[1.3fr_.7fr]" : ""}`}>
      <div className="max-w-[760px]">
        <BreadcrumbNav items={crumbs} light />
        <h1 className="font-heading text-[clamp(2.1rem,4.4vw,3.7rem)] font-black leading-[1.05] tracking-[-0.02em] text-ink">
          {title}
        </h1>
        <p className="mt-5 max-w-[62ch] text-[1.06rem] leading-[1.75] text-[#334155] md:text-[1.15rem]">{intro}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="tel:+972528126653" className="btn btn-call btn-lg">
            <Phone className="h-5 w-5" aria-hidden="true" />
            התקשרו עכשיו
          </a>
          <a href="https://wa.me/972528126653" target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-lg">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {waLabel}
          </a>
        </div>
      </div>
      {visual && <div className="hidden lg:block">{visual}</div>}
    </div>
  </section>
);

/** Product-style stage for a service icon (same treatment as the technology cards). */
export const IconStage = ({ src, alt }: { src: string; alt: string }) => (
  <div className="relative mx-auto grid aspect-square w-full max-w-[360px] place-items-center">
    <div aria-hidden="true" className="absolute inset-0 rounded-full bg-[radial-gradient(60%_60%_at_50%_45%,#fff_0%,#E3ECF2_70%,rgba(227,236,242,0)_100%)]" />
    <div aria-hidden="true" className="absolute bottom-[14%] left-[26%] right-[26%] h-5 rounded-[50%] bg-[radial-gradient(closest-side,rgba(11,31,58,.28),transparent)] blur-[3px]" />
    <img src={src} alt={alt} width={240} height={240} className="relative w-[64%] animate-[float_6s_ease-in-out_infinite] object-contain drop-shadow-[0_24px_30px_rgba(11,31,58,.18)] motion-reduce:animate-none" />
  </div>
);

/** Sticky contact card (desktop side column, first block on mobile). */
export const ContactAside = ({ items }: { items: { icon: any; title: string; text: string }[] }) => (
  <aside className="lg:sticky lg:top-[96px]">
    <div className="overflow-hidden rounded-[24px] bg-ink text-white shadow-[0_30px_60px_-36px_rgba(11,31,58,.7)]">
      <div className="p-6 md:p-7">
        <a href="tel:+972528126653" className="flex items-center gap-3 font-heading text-[30px] font-black leading-none text-white no-underline hover:text-copper-light">
          <Phone className="h-6 w-6 text-copper-light" aria-hidden="true" />
          <span dir="ltr">052-8126653</span>
        </a>
        <div className="mt-5 hidden gap-2.5 lg:grid">
          <a href="tel:+972528126653" className="btn btn-call w-full">
            <Phone className="h-5 w-5" aria-hidden="true" />
            התקשרו עכשיו
          </a>
          <a href="https://wa.me/972528126653" target="_blank" rel="noopener noreferrer" className="btn btn-wa w-full">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            וואטסאפ
          </a>
        </div>
      </div>
      <ul className="grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-1">
        {items.map((it) => (
          <li key={it.title} className="flex items-start gap-3 border-b border-white/10 px-6 py-4 last:border-b-0">
            <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/[.07] text-copper-light">
              <it.icon className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <span>
              <b className="block font-heading text-[17px] font-black leading-tight">{it.title}</b>
              <span className="mt-0.5 block text-[14px] leading-snug text-[#B9C8DA]">{it.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  </aside>
);

export const SectionTitle = ({ children, sub, id }: { children: ReactNode; sub?: ReactNode; id?: string }) => (
  <div className="mb-6 md:mb-8">
    <h2 id={id} className="font-heading text-[clamp(1.6rem,2.6vw,2.3rem)] font-black leading-[1.15] tracking-[-0.01em] text-ink">
      {children}
    </h2>
    {sub && <p className="mt-2 text-[16px] text-steel">{sub}</p>}
  </div>
);

/** Two-column check list inside one calm panel (instead of a box per item). */
export const CheckPanel = ({ items }: { items: string[] }) => (
  <ul className="grid gap-x-8 gap-y-1 rounded-[24px] bg-[#F4F7FA] p-6 sm:grid-cols-2 md:p-8">
    {items.map((t) => (
      <li key={t} className="flex items-center gap-3 border-b border-[rgba(11,31,58,.07)] py-3 last:border-b-0 sm:[&:nth-last-child(2):nth-child(odd)]:border-b-0">
        <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-copper text-white">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        </span>
        <span className="text-[16.5px] font-semibold text-ink">{t}</span>
      </li>
    ))}
  </ul>
);

/** Accordion that keeps every answer in the DOM (good for SEO and find-in-page). */
export const Faq = ({ items }: { items: { question: string; answer: string }[] }) => (
  <div className="divide-y divide-[rgba(11,31,58,.08)] overflow-hidden rounded-[24px] border border-[rgba(11,31,58,.08)] bg-white">
    {items.map((f, i) => (
      <details key={i} className="group" open={i === 0}>
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-right transition-colors hover:bg-[#F4F7FA] md:px-7 [&::-webkit-details-marker]:hidden">
          <h3 className="font-heading text-[17px] font-black leading-snug text-ink md:text-[18px]">{f.question}</h3>
          <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[rgba(14,116,144,.1)] text-water transition-transform duration-300 group-open:rotate-45 group-open:bg-copper group-open:text-white">
            <Plus className="h-4 w-4" />
          </span>
        </summary>
        <p className="px-6 pb-6 text-[16px] leading-[1.75] text-[#475569] md:px-7">{f.answer}</p>
      </details>
    ))}
  </div>
);

/** Generic light hero for listing / content pages. Title is passed as nodes so
    existing highlighted spans keep their text; `accent` styles those spans. */
export const PageHero = ({
  crumbs,
  title,
  intro,
  children,
  bottom = "#fff",
  center = false,
  eyebrow,
}: {
  eyebrow?: ReactNode;
  crumbs?: { label: string; href?: string }[];
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  bottom?: string;
  center?: boolean;
}) => (
  <section className="relative overflow-hidden" style={{ background: `linear-gradient(180deg,#E6ECF2 0%,#EFF3F7 55%,${bottom} 100%)` }}>
    <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,.95),rgba(255,255,255,0))]" />
    <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-10 h-[360px] w-[360px] rounded-full bg-[radial-gradient(closest-side,rgba(14,116,144,.10),rgba(14,116,144,0))]" />
    <div className={`relative mx-auto max-w-[1240px] px-5 pb-14 pt-8 md:px-7 md:pb-20 md:pt-12 ${center ? "text-center" : ""}`}>
      {crumbs && <BreadcrumbNav items={crumbs} light className={center ? "[&_ol]:justify-center" : ""} />}
      <div className={`max-w-[820px] ${center ? "mx-auto" : ""}`}>
        {eyebrow}
        <h1 className="font-heading text-[clamp(2.1rem,4.6vw,4rem)] font-black leading-[1.05] tracking-[-0.02em] text-ink [&_.hl]:mt-1 [&_.hl]:block [&_.hl]:text-copper">
          {title}
        </h1>
        {intro && <p className={`mt-5 max-w-[62ch] text-[1.06rem] leading-[1.75] text-[#334155] md:text-[1.18rem] ${center ? "mx-auto" : ""}`}>{intro}</p>}
        {children}
      </div>
    </div>
  </section>
);
