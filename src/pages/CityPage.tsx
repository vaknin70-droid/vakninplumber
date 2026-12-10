import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Phone, MapPin, Clock, Shield } from "lucide-react";
import { InnerHero, ContactAside, SectionTitle, CheckPanel, Faq } from "@/components/inner/Inner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import LeadCaptureBlock from "@/components/LeadCaptureBlock";
import { getCityBySlug, cityPages } from "@/data/cities";

const services = [
  "פתיחת סתימות",
  "תיקון נזילות",
  "איתור נזילות סמויות",
  "תיקון והחלפת צנרת",
  "תיקון דוד שמש",
  "התקנת אינסטלציה",
  "שירות מהיר לתקלות דחופות",
  "תיקון אסלות",
];

const CityPage = () => {
  const { citySlug } = useParams<{ citySlug: string }>();
  const city = getCityBySlug(citySlug || "");

  if (!city) return <Navigate to="/" replace />;

  const otherCities = cityPages.filter((c) => c.slug !== citySlug).slice(0, 6);

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: `ואקנין אינסטלציה - ${city.name}`,
    description: city.metaDescription,
    telephone: "+972528126653",
    url: `https://www.vakninplumber.co.il/city/${city.slug}`,
    areaServed: { "@type": "City", name: city.name },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "07:00",
      closes: "22:00",
    },
  };

  const faqSchema = city.faq && city.faq.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: city.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  } : null;

  return (
    <>
      <Helmet>
        <title>{city.title}</title>
        <meta name="description" content={city.metaDescription} />
        <link rel="canonical" href={`https://www.vakninplumber.co.il/city/${city.slug}`} />
        <meta property="og:title" content={city.title} />
        <meta property="og:description" content={city.metaDescription} />
        <meta property="og:url" content={`https://www.vakninplumber.co.il/city/${city.slug}`} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="he_IL" />
        <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
        {faqSchema && (
          <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        )}
      </Helmet>
      <Navbar />
      <main className="bg-white">
        <InnerHero
          crumbs={[
            { label: "ראשי", href: "/" },
            { label: "אזורי שירות", href: "/#areas" },
            { label: city.name },
          ]}
          title={city.h1}
          intro={city.intro}
          waLabel="ווטסאפ"
          visual={
            <div className="relative mx-auto grid aspect-square w-full max-w-[340px] place-items-center">
              <div aria-hidden="true" className="absolute inset-0 rounded-full bg-[radial-gradient(60%_60%_at_50%_45%,#fff_0%,#E3ECF2_70%,rgba(227,236,242,0)_100%)]" />
              <div aria-hidden="true" className="absolute inset-[18%] rounded-full border-2 border-dashed border-water/25" />
              <span className="relative grid h-28 w-28 place-items-center rounded-full bg-ink text-copper-light shadow-[0_30px_50px_-24px_rgba(11,31,58,.7)]">
                <MapPin className="h-12 w-12" aria-hidden="true" />
              </span>
            </div>
          }
        />

        <div className="mx-auto grid max-w-[1240px] gap-10 px-5 pb-20 md:px-7 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
          <div className="order-2 min-w-0 space-y-16 md:space-y-20 lg:order-1">
            {/* Emergency CTA */}
            <section className="flex flex-col items-start gap-5 rounded-[24px] border border-copper/20 bg-[linear-gradient(135deg,#FBF4EE,#fff)] p-6 md:flex-row md:items-center md:justify-between md:p-8">
              <div>
                <h2 className="font-heading text-[clamp(1.35rem,2.2vw,1.8rem)] font-black leading-tight text-ink">{city.emergencyH2}</h2>
                <p className="mt-2 text-[16px] text-[#475569]">
                  הגעה מהירה לכל אזור ב{city.name}, אבחון מקצועי ופתרון מסודר עם ציוד מתקדם.
                </p>
              </div>
              <a href="tel:+972528126653" className="btn btn-call shrink-0">
                <Phone className="h-5 w-5" aria-hidden="true" />
                דברו איתנו
              </a>
            </section>

            {/* Services list */}
            <section aria-labelledby="svc-title">
              <SectionTitle id="svc-title">שירותי אינסטלציה ב{city.name}</SectionTitle>
              <CheckPanel items={services} />
            </section>

            {/* Neighborhoods */}
            <section aria-labelledby="hood-title">
              <SectionTitle id="hood-title">שכונות שאנו משרתים ב{city.name}</SectionTitle>
              <div className="flex flex-wrap gap-2.5">
                {(city.neighborhoods ?? []).map((n) => (
                  <span key={n} className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(14,116,144,.18)] bg-[rgba(14,116,144,.06)] px-4 py-2 text-[15px] font-semibold text-water">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {n}
                  </span>
                ))}
              </div>
            </section>

            {/* SEO content block */}
            {city.seoContent && (
              <section className="border-r-4 border-copper pr-6">
                <p className="text-[16.5px] leading-[1.85] text-[#334155]">{city.seoContent}</p>
              </section>
            )}

            <LeadCaptureBlock />

            {/* FAQ Section */}
            {city.faq && city.faq.length > 0 && (
              <section aria-labelledby="faq-title">
                <SectionTitle id="faq-title">שאלות נפוצות — אינסטלטור ב{city.name}</SectionTitle>
                <Faq items={city.faq} />
              </section>
            )}

            {/* Other cities */}
            <section aria-labelledby="oc-title">
              <SectionTitle id="oc-title">אזורי שירות נוספים</SectionTitle>
              <div className="flex flex-wrap gap-2.5">
                {otherCities.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/city/${c.slug}`}
                    className="rounded-full border border-[rgba(11,31,58,.1)] bg-white px-4 py-2 text-[15px] font-semibold text-ink no-underline transition-colors hover:border-copper/40 hover:text-copper-deep"
                  >
                    {`אינסטלטור ב${c.name}`}
                  </Link>
                ))}
              </div>
            </section>
          </div>

          <div className="order-1 -mt-6 lg:order-2 lg:mt-0">
            <ContactAside
              items={[
                { icon: Clock, title: "הגעה מהירה", text: `מענה מהיר לכל מקום ב${city.name}` },
                { icon: Shield, title: "אחריות על העבודה", text: "ביטוח מלא ואחריות עד שנה" },
                { icon: MapPin, title: "מכירים את האזור", text: city.areaDescription },
              ]}
            />
          </div>
        </div>
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
};

export default CityPage;
