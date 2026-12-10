import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Phone, MessageCircle, CheckCircle2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InnerHero, IconStage, SectionTitle, CheckPanel, Faq } from "@/components/inner/Inner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import LeadCaptureBlock from "@/components/LeadCaptureBlock";
import { getTechBySlug } from "@/data/technology";

const TechnologyPage = () => {
  const { techSlug } = useParams<{ techSlug: string }>();
  const tech = getTechBySlug(techSlug || "");

  if (!tech) return <Navigate to="/" replace />;

  const url = `https://www.vakninplumber.co.il/technology/${tech.slug}`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tech.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: tech.h1,
    description: tech.metaDescription,
    image: tech.image,
    author: { "@type": "Organization", name: "ואקנין אינסטלציה" },
    publisher: {
      "@type": "Plumber",
      name: "ואקנין אינסטלציה",
      telephone: "+972528126653",
      url: "https://www.vakninplumber.co.il",
    },
    mainEntityOfPage: url,
  };

  return (
    <>
      <Helmet>
        <title>{tech.title}</title>
        <meta name="description" content={tech.metaDescription} />
        <meta name="keywords" content={tech.keywords.join(", ")} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={tech.title} />
        <meta property="og:description" content={tech.metaDescription} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={tech.image} />
        <meta property="og:type" content="article" />
        <meta property="og:locale" content="he_IL" />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <Navbar />
      <main className="bg-white">
        <InnerHero
          crumbs={[
            { label: "ראשי", href: "/" },
            { label: "טכנולוגיה וציוד" },
            { label: tech.name },
          ]}
          title={tech.h1}
          intro={tech.intro}
          visual={<IconStage src={tech.image} alt={tech.imageAlt} />}
        />

        <div className="mx-auto max-w-[1000px] space-y-16 px-5 pb-20 md:space-y-20 md:px-7">
          {/* Benefits */}
          <section aria-labelledby="tb-title">
            <SectionTitle id="tb-title">למה זה חשוב לכם</SectionTitle>
            <CheckPanel items={tech.benefits} />
          </section>

          {/* How it works */}
          <section aria-labelledby="th-title">
            <SectionTitle id="th-title">איך זה עובד</SectionTitle>
            <ol className="relative space-y-3">
              <span aria-hidden="true" className="absolute bottom-8 right-[27px] top-8 w-[2px] bg-gradient-to-b from-water/40 via-water/25 to-transparent" />
              {tech.howItWorks.map((step, i) => (
                <li key={i} className="relative grid grid-cols-[56px_1fr] gap-4 md:gap-5">
                  <span aria-hidden="true" className="relative z-[1] grid h-14 w-14 place-items-center rounded-full border-4 border-white bg-ink font-heading text-[20px] font-black text-white shadow-[0_10px_20px_-10px_rgba(11,31,58,.6)]">
                    {i + 1}
                  </span>
                  <div className="rounded-[20px] bg-[#F4F7FA] px-5 py-4 md:px-6 md:py-5">
                    <h3 className="font-heading text-[18px] font-black text-ink md:text-[19px]">{step.title}</h3>
                    <p className="mt-1.5 text-[15.5px] leading-[1.7] text-[#475569] md:text-[16px]">{step.content}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* FAQ */}
          <section aria-labelledby="tf-title">
            <SectionTitle id="tf-title">שאלות נפוצות</SectionTitle>
            <Faq items={tech.faqs} />
          </section>

          <LeadCaptureBlock />

          {/* Related service */}
          {tech.relatedService && (
            <section aria-labelledby="tr-title">
              <SectionTitle id="tr-title">השירות המלא בתחום</SectionTitle>
              <Link
                to={`/services/${tech.relatedService.serviceSlug}`}
                className="group flex items-center justify-between gap-4 rounded-[22px] border border-[rgba(11,31,58,.08)] bg-white p-6 no-underline shadow-[0_24px_50px_-40px_rgba(11,31,58,.55)] transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-copper/40"
              >
                <span className="font-heading text-[19px] font-black text-ink transition-colors group-hover:text-copper-deep">
                  {tech.relatedService.label}
                </span>
                <ArrowLeft className="h-5 w-5 shrink-0 text-copper transition-transform group-hover:-translate-x-1" aria-hidden="true" />
              </Link>
            </section>
          )}
        </div>
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
};

export default TechnologyPage;
