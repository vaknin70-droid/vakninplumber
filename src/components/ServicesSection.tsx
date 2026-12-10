import { ArrowLeft } from "lucide-react";
import { servicePages } from "@/data/services";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import ServiceIcon from "@/components/brand/ServiceIcon";
import SectionHead from "@/components/brand/SectionHead";

const topServiceSlugs = ["pipe-repair", "sewer-camera-inspection", "drain-cleaning"];

interface ServicesSectionProps {
  showAll?: boolean;
}

const firstSentence = (s: string) => s.split(".")[0] + ".";

/**
 * Services as a "manifold": one header pipe feeding a numbered schedule of services.
 * Hovering/focusing a row opens its branch and water runs down into it.
 */
const ServicesSection = ({ showAll = false }: ServicesSectionProps) => {
  const ref = useScrollReveal();

  const displayServices = showAll
    ? servicePages
    : servicePages.filter((s) => topServiceSlugs.includes(s.slug));

  if (showAll) {
    // Full index (/services): a parts-list grid, numbered like a drawing schedule
    return (
      <section ref={ref as React.RefObject<HTMLElement>} id="services" className="py-6">
        <ol className="grid grid-cols-1 border-t border-[rgba(11,31,58,.14)] sm:grid-cols-2 lg:grid-cols-3">
          {displayServices.map((service, idx) => (
            <li key={service.slug} className="border-b border-[rgba(11,31,58,.14)] sm:[&:nth-child(odd)]:border-l lg:[&:nth-child(odd)]:border-l-0 lg:[&:not(:nth-child(3n))]:border-l">
              <a
                href={`/services/${service.slug}`}
                className="svc-cell group flex h-full flex-col gap-4 p-6 no-underline transition-colors duration-300 hover:bg-paper md:p-8"
              >
                <div className="flex items-start justify-between">
                  <ServiceIcon slug={service.slug} className="h-14 w-14 text-ink" />
                  <span className="text-[13px] font-bold tabular-nums tracking-[.14em] text-steel" aria-hidden="true">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-heading text-[1.5rem] font-black leading-tight text-ink">{service.name}</h3>
                <p className="line-clamp-3 text-[15.5px] leading-[1.65] text-steel">{firstSentence(service.intro)}</p>
                <span className="flow-link mt-auto self-start">
                  <span>למידע נוסף</span>
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="services"
      className="relative bg-white py-[clamp(4rem,9vw,8rem)]"
    >
      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 md:px-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
          <SectionHead index="01" title="השירותים שלנו" />
          <a href="/services" className="flow-link mt-8 text-[1.0625rem]">
            <span>לכל שירותי האינסטלציה שלנו</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="relative lg:col-span-8">
          {/* header pipe */}
          <div aria-hidden="true" className="manifold-header" />
          <ol className="flex flex-col">
            {displayServices.map((service, idx) => (
              <li key={service.slug} className={`reveal reveal-up stagger-${idx + 1}`}>
                <a href={`/services/${service.slug}`} className="svc-row group no-underline">
                  <span aria-hidden="true" className="svc-branch"><span /></span>
                  <span className="text-[13px] font-bold tabular-nums tracking-[.14em] text-steel pt-2" aria-hidden="true">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="grid h-16 w-16 shrink-0 place-items-center rounded-md border border-[rgba(11,31,58,.14)] bg-paper text-ink transition-colors duration-300 group-hover:bg-white">
                    <ServiceIcon slug={service.slug} className="h-11 w-11" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-2 max-sm:basis-full">
                    <h3 className="font-heading text-[1.6rem] font-black leading-tight text-ink md:text-[2rem]">{service.name}</h3>
                    <p className="text-[15.5px] leading-[1.65] text-steel md:text-[1.0625rem]">{firstSentence(service.intro)}</p>
                    <span className="flow-link mt-1 self-start text-[15px]">
                      <span>למידע נוסף</span>
                      <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
