import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Phone, MessageCircle, CheckCircle2, Cpu, Award, Clock, Shield, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import LeadCaptureBlock from "@/components/LeadCaptureBlock";
import { getServiceBySlug, servicePages } from "@/data/services";

const ServicePage = () => {
  const { serviceSlug } = useParams<{ serviceSlug: string }>();
  const service = getServiceBySlug(serviceSlug || "");

  if (!service) return <Navigate to="/" replace />;

  const relatedServices = servicePages.filter((s) =>
    service.relatedServiceSlugs.includes(s.slug)
  );

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.metaDescription,
    provider: {
      "@type": "Plumber",
      name: "ואקנין אינסטלציה",
      telephone: "+972528126653",
      url: "https://www.vakninplumber.co.il",
    },
    areaServed: "מרכז ישראל",
    url: `https://www.vakninplumber.co.il/services/${service.slug}`,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <Helmet>
        <title>{service.title}</title>
        <meta name="description" content={service.metaDescription} />
        <meta name="keywords" content={service.keywords.join(", ")} />
        <link rel="canonical" href={`https://www.vakninplumber.co.il/services/${service.slug}`} />
        <meta property="og:title" content={service.title} />
        <meta property="og:description" content={service.metaDescription} />
        <meta property="og:url" content={`https://www.vakninplumber.co.il/services/${service.slug}`} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="he_IL" />
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="bg-primary/5 py-12 md:py-16 lg:py-20">
          <div className="container px-4 sm:px-6">
            <div className="max-w-5xl mx-auto">
              <BreadcrumbNav
                items={[
                  { label: "ראשי", href: "/" },
                  { label: "שירותים", href: "/#services" },
                  { label: service.name },
                ]}
              />
              <span className="text-4xl md:text-5xl mb-3 md:mb-4 block">{service.icon}</span>
              <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 md:mb-6 leading-tight">
                {service.h1}
              </h1>
              <p className="text-muted-foreground text-sm md:text-lg leading-relaxed mb-6 md:mb-8 max-w-2xl">
                {service.intro}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <Button variant="hero" size="xl" asChild>
                  <a href="tel:+972528126653">
                    <Phone className="w-5 h-5" />
                    התקשרו עכשיו
                  </a>
                </Button>
                <Button variant="hero-outline" size="xl" className="border-accent text-accent hover:bg-accent/10" asChild>
                  <a href="https://wa.me/972528126653" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-5 h-5" />
                    וואטסאפ
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* All sections share one centered container */}
        <div className="container px-4 sm:px-6 py-10 md:py-16">
          <div className="max-w-5xl mx-auto space-y-12 md:space-y-16">

            {/* Benefits */}
            <section>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                {service.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3 bg-card border border-border rounded-xl p-5">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Trust bar */}
            <section className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {[
                { icon: Clock, label: "הגעה מהירה", value: "30-60 דק'" },
                { icon: Shield, label: "אחריות מלאה", value: "עד שנה" },
                { icon: Award, label: "ניסיון", value: "15+ שנה" },
                { icon: Star, label: "שביעות רצון", value: "98%" },
              ].map((item) => (
                <div key={item.label} className="text-center bg-secondary rounded-xl p-5">
                  <item.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                  <div className="font-heading font-bold text-foreground text-lg">{item.value}</div>
                  <div className="text-muted-foreground text-sm">{item.label}</div>
                </div>
              ))}
            </section>

            {/* Process */}
            <section>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-6 md:mb-8">
                איך אנחנו עובדים
              </h2>
              <div className="space-y-4">
                {service.process.map((step, i) => (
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

            {/* Technologies */}
            <section>
              <div className="mb-6 md:mb-8">
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-1.5">
                  הציוד והטכנולוגיות שלנו
                </h2>
                <p className="text-muted-foreground">
                  אנחנו משתמשים אך ורק בציוד מקצועי מהחברות המובילות בעולם
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5">
                {service.technologies.map((tech, i) => (
                  <div key={i} className="bg-card border border-border rounded-xl p-5 md:p-6 hover:border-primary/30 hover:shadow-md transition-all">
                    <div className="flex items-start justify-between mb-2 md:mb-3">
                      <h3 className="font-heading font-bold text-foreground text-base md:text-lg">{tech.name}</h3>
                      <span className="bg-accent/5 text-accent text-xs font-bold px-3 py-1 rounded-md flex-shrink-0 mr-2">
                        {tech.brand}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{tech.description}</p>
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
                {service.faqs.map((faq, i) => (
                  <div key={i} className="bg-secondary rounded-xl p-5 md:p-6">
                    <h3 className="font-heading font-semibold text-foreground mb-2 text-base md:text-lg">{faq.question}</h3>
                    <p className="text-muted-foreground text-sm md:text-base">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>


            {/* Google Reviews */}
            <section>
              <div className="flex items-center gap-3 mb-6 md:mb-8">
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                  מה לקוחות אומרים עלינו
                </h2>
                <div className="flex items-center gap-1.5 bg-[#FFF8E1] border border-[#FFC107]/30 rounded-full px-3 py-1">
                  <svg className="w-4 h-4 text-[#FFC107]" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  <span className="text-xs font-bold text-[#B8860B]">4.9 בגוגל</span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    name: "אופיר ישר",
                    rating: 5,
                    text: "ממליצה בחום על ואקנין אינסטלציה! שירות מקצועי, אמין ואדיב, עם יחס אישי וסבלני. אפשר להרגיש שמדובר בבעל מקצוע רציני שאכפת לו מהלקוחות ונותן שירות ברמה גבוהה. ממליצה מאוד לכל מי שמחפש אינסטלטור לסמוך עליו.",
                    initial: "א"
                  },
                  {
                    name: "לי",
                    rating: 5,
                    text: "ממליצה בחום על ואקנין אינסטלציה! איש מקצוע אמין, הגיע בזמן, ישר והגון. פתר את הבעיה במקצועיות רבה וגבה מחיר הוגן לחלוטין. מעבר לזה, הוא פשוט אדם נעים ושירותי. כיף שיש אנשי מקצוע כאלה!",
                    initial: "ל"
                  },
                  {
                    name: "אברהם",
                    rating: 5,
                    text: "מקצועי מאוד עם ניסיון רב שנים. עובד נקי, מסודר וברמה גבוהה מאוד. שירות אמין ואדיב — ממליץ בחום!",
                    initial: "א"
                  }
                ].map((review, i) => (
                  <div key={i} className="bg-card border border-border rounded-xl p-5 md:p-6 flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-base flex-shrink-0">
                        {review.initial}
                      </div>
                      <div>
                        <div className="font-heading font-bold text-foreground text-sm">{review.name}</div>
                        <div className="flex gap-0.5 mt-0.5">
                          {Array.from({length: review.rating}).map((_, j) => (
                            <svg key={j} className="w-3.5 h-3.5 text-[#FFC107]" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                          ))}
                        </div>
                      </div>
                      <div className="mr-auto opacity-60">
                        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                        </svg>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed text-right">{review.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <LeadCaptureBlock />

            {/* Related services */}
            {relatedServices.length > 0 && (
              <section>
                <h2 className="font-heading text-xl md:text-2xl font-bold text-foreground mb-4 md:mb-6">שירותים נוספים</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {relatedServices.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/services/${s.slug}`}
                      className="bg-card border border-border rounded-xl p-5 md:p-6 hover:border-primary/30 hover:shadow-md transition-all group text-center"
                    >
                      <span className="font-heading font-bold text-foreground group-hover:text-primary transition-colors">
                        {s.name}
                      </span>
                    </Link>
                  ))}
                </div>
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

export default ServicePage;
