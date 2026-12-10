import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Phone, MessageCircle, CheckCircle2, MapPin, Clock, Shield, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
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
  const [openFaq, setOpenFaq] = useState<number | null>(null);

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
      <main>
        {/* Hero */}
        <section className="bg-primary/5 py-12 md:py-16">
          <div className="container px-4 sm:px-6">
            <div className="max-w-5xl mx-auto">
              <BreadcrumbNav
                items={[
                  { label: "ראשי", href: "/" },
                  { label: "אזורי שירות", href: "/#areas" },
                  { label: city.name },
                ]}
              />
              <h1 className="mb-3 md:mb-4 font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">{city.h1}</h1>
              <p className="mb-6 md:mb-8 max-w-2xl text-sm md:text-lg text-muted-foreground">{city.intro}</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button variant="hero" size="xl" asChild>
                  <a href="tel:+972528126653">
                    <Phone className="h-5 w-5" />
                    התקשרו עכשיו
                  </a>
                </Button>
                <Button variant="hero-outline" size="xl" className="border-accent text-accent hover:bg-accent/10" asChild>
                  <a href="https://wa.me/972528126653" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-5 w-5" />
                    ווטסאפ
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* All content in one centered container */}
        <div className="container px-4 sm:px-6 py-10 md:py-16">
          <div className="max-w-5xl mx-auto space-y-10 md:space-y-14">

            {/* Emergency CTA */}
            <section className="rounded-2xl border border-primary/15 bg-primary/5 p-6 md:p-8">
              <h2 className="mb-2 font-heading text-xl md:text-2xl font-bold text-foreground">{city.emergencyH2}</h2>
              <p className="mb-5 text-muted-foreground text-sm md:text-base">
                הגעה מהירה לכל אזור ב{city.name}, אבחון מקצועי ופתרון מסודר עם ציוד מתקדם.
              </p>
              <Button variant="hero" size="xl" asChild>
                <a href="tel:+972528126653">
                  <Phone className="h-5 w-5" />
                  דברו איתנו
                </a>
              </Button>
            </section>

            {/* Trust icons */}
            <section className="grid grid-cols-1 gap-3 md:gap-4 md:grid-cols-3">
              {[
                { icon: Clock, title: "הגעה מהירה", desc: `מענה מהיר לכל מקום ב${city.name}` },
                { icon: Shield, title: "אחריות על העבודה", desc: "ביטוח מלא ואחריות עד שנה" },
                { icon: MapPin, title: "מכירים את האזור", desc: city.areaDescription },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 md:p-6">
                  <item.icon className="h-7 w-7 flex-shrink-0 text-primary mt-0.5" />
                  <div>
                    <h3 className="font-heading font-bold text-foreground mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </section>

            {/* Services list */}
            <section>
              <h2 className="mb-5 md:mb-6 font-heading text-xl md:text-2xl font-bold text-foreground">שירותי אינסטלציה ב{city.name}</h2>
              <div className="grid grid-cols-1 gap-2 md:gap-3 sm:grid-cols-2">
                {services.map((s) => (
                  <div key={s} className="flex items-center gap-3 rounded-lg bg-secondary p-4">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-primary" />
                    <span className="font-medium text-foreground">{s}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Neighborhoods */}
            <section>
              <h2 className="mb-4 md:mb-5 font-heading text-xl md:text-2xl font-bold text-foreground">שכונות שאנו משרתים ב{city.name}</h2>
              <div className="flex flex-wrap gap-2 md:gap-3">
                {(city.neighborhoods ?? []).map((n) => (
                  <span key={n} className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                    {n}
                  </span>
                ))}
              </div>
            </section>

            {/* SEO content block */}
            {city.seoContent && (
              <section className="rounded-2xl bg-secondary/50 p-6 md:p-8">
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{city.seoContent}</p>
              </section>
            )}

            <LeadCaptureBlock />

            {/* FAQ Section */}
            {city.faq && city.faq.length > 0 && (
              <section>
                <h2 className="mb-5 md:mb-6 font-heading text-xl md:text-2xl font-bold text-foreground">
                  שאלות נפוצות — אינסטלטור ב{city.name}
                </h2>
                <div className="space-y-3">
                  {city.faq.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-border bg-card overflow-hidden"
                    >
                      <button
                        onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                        className="w-full flex items-center justify-between gap-4 p-5 text-right font-medium text-foreground hover:bg-secondary/50 transition-colors"
                        aria-expanded={openFaq === idx}
                      >
                        <span className="font-heading font-bold text-sm md:text-base">{item.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 flex-shrink-0 text-primary transition-transform duration-200 ${openFaq === idx ? "rotate-180" : ""}`}
                        />
                      </button>
                      {openFaq === idx && (
                        <div className="px-5 pb-5 pt-1 text-sm md:text-base text-muted-foreground leading-relaxed border-t border-border">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Other cities */}
            <section>
              <h2 className="mb-4 font-heading text-xl font-bold text-foreground">אזורי שירות נוספים</h2>
              <div className="flex flex-wrap gap-2 md:gap-3">
                {otherCities.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/city/${c.slug}`}
                    className="rounded-full bg-secondary px-4 py-2 text-sm text-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                  >
                    {`אינסטלטור ב${c.name}`}
                  </Link>
                ))}
              </div>
            </section>

          </div>
        </div>
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
};

export default CityPage;
