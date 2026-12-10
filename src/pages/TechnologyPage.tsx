import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Phone, MessageCircle, CheckCircle2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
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
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1F3A] via-[#0B1F3A] to-[#0E7490]">
          <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-white/5 blur-3xl" />
          <div className="container relative z-10 px-4 sm:px-6 py-12 md:py-16 lg:py-20">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-[1fr_auto] gap-8 md:gap-10 items-center">
              <div>
                <BreadcrumbNav
                  items={[
                    { label: "ראשי", href: "/" },
                    { label: "טכנולוגיה וציוד" },
                    { label: tech.name },
                  ]}
                />
                <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 md:mb-6 leading-tight tracking-tight">
                  {tech.h1}
                </h1>
                <p className="text-white/80 text-sm md:text-lg leading-relaxed mb-6 md:mb-8 max-w-2xl">
                  {tech.intro}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                  <Button variant="hero" size="xl" asChild>
                    <a href="tel:+972528126653">
                      <Phone className="w-5 h-5" />
                      התקשרו עכשיו
                    </a>
                  </Button>
                  <Button
                    variant="hero-outline"
                    size="xl"
                    className="border-white/40 text-white hover:bg-white/10"
                    asChild
                  >
                    <a href="https://wa.me/972528126653" target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="w-5 h-5" />
                      וואטסאפ
                    </a>
                  </Button>
                </div>
              </div>

              <div className="hidden lg:flex justify-center">
                <div className="w-64 h-64 rounded-[32px] bg-white/95 shadow-2xl flex items-center justify-center p-6">
                  <img
                    src={tech.image}
                    alt={tech.imageAlt}
                    className="max-w-full max-h-full object-contain drop-shadow-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <div className="container px-4 sm:px-6 py-10 md:py-16">
          <div className="max-w-5xl mx-auto space-y-12 md:space-y-16">

            {/* Benefits */}
            <section>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-6 md:mb-8">
                למה זה חשוב לכם
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                {tech.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3 bg-card border border-border rounded-xl p-5">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* How it works */}
            <section>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-6 md:mb-8">
                איך זה עובד
              </h2>
              <div className="space-y-4">
                {tech.howItWorks.map((step, i) => (
                  <div key={i} className="flex gap-4 md:gap-5 bg-card border border-border rounded-xl p-5 md:p-6">
                    <span className="bg-primary text-primary-foreground w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold flex-shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-heading font-bold text-foreground text-base md:text-lg mb-1.5">{step.title}</h3>
                      <p className="text-muted-foreground leading-relaxed text-sm md:text-base">{step.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQ */}
            <section>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-6 md:mb-8">
                שאלות נפוצות
              </h2>
              <div className="space-y-3 md:space-y-4">
                {tech.faqs.map((faq, i) => (
                  <div key={i} className="bg-secondary rounded-xl p-5 md:p-6">
                    <h3 className="font-heading font-semibold text-foreground mb-2 text-base md:text-lg">{faq.question}</h3>
                    <p className="text-muted-foreground text-sm md:text-base">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <LeadCaptureBlock />

            {/* Related service */}
            {tech.relatedService && (
              <section>
                <h2 className="font-heading text-xl md:text-2xl font-bold text-foreground mb-4 md:mb-6">
                  השירות המלא בתחום
                </h2>
                <Link
                  to={`/services/${tech.relatedService.serviceSlug}`}
                  className="group flex items-center justify-between gap-4 bg-card border border-border rounded-xl p-5 md:p-6 hover:border-primary/30 hover:shadow-md transition-all"
                >
                  <span className="font-heading font-bold text-foreground text-base md:text-lg group-hover:text-primary transition-colors">
                    {tech.relatedService.label}
                  </span>
                  <ArrowLeft className="w-5 h-5 text-primary flex-shrink-0 transition-transform group-hover:-translate-x-1" />
                </Link>
              </section>
            )}

          </div>
        </div>
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
};

export default TechnologyPage;
