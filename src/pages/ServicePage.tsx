import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, Award, Clock, Shield, Star } from "lucide-react";
import { InnerHero, IconStage, ContactAside, SectionTitle, CheckPanel, Faq } from "@/components/inner/Inner";
import repairIcon from "@/assets/icons/repair.webp";
import cameraIcon from "@/assets/icons/camera.webp";
import drainIcon from "@/assets/icons/drain.webp";
import tapIcon from "@/assets/icons/tap.webp";
import toiletIcon from "@/assets/icons/toilet.webp";
import dodIcon from "@/assets/icons/dod.webp";
import kitchenIcon from "@/assets/icons/kitchen.png";
import piperepairIcon from "@/assets/icons/piperepair.webp";
import bathIcon from "@/assets/icons/bath.webp";

const serviceIcons: Record<string, any> = {
  "pipe-repair": repairIcon,
  "sewer-camera-inspection": cameraIcon,
  "drain-cleaning": drainIcon,
  "faucet-installation": tapIcon,
  "toilet-repair": toiletIcon,
  "water-heater-service": dodIcon,
  "kitchen-plumbing-service": kitchenIcon,
  "sewer-repair": piperepairIcon,
  "bathroom-plumbing-service": bathIcon,
};
const iconSrc = (slug: string) => { const i = serviceIcons[slug]; return i ? (i.src || i) : null; };

const reviews = [
  { name: "אופיר ישר", initial: "א", text: "ממליצה בחום על ואקנין אינסטלציה! שירות מקצועי, אמין ואדיב, עם יחס אישי וסבלני. אפשר להרגיש שמדובר בבעל מקצוע רציני שאכפת לו מהלקוחות ונותן שירות ברמה גבוהה. ממליצה מאוד לכל מי שמחפש אינסטלטור לסמוך עליו." },
  { name: "לי", initial: "ל", text: "ממליצה בחום על ואקנין אינסטלציה! איש מקצוע אמין, הגיע בזמן, ישר והגון. פתר את הבעיה במקצועיות רבה וגבה מחיר הוגן לחלוטין. מעבר לזה, הוא פשוט אדם נעים ושירותי. כיף שיש אנשי מקצוע כאלה!" },
  { name: "אברהם", initial: "א", text: "מקצועי מאוד עם ניסיון רב שנים. עובד נקי, מסודר וברמה גבוהה מאוד. שירות אמין ואדיב — ממליץ בחום!" },
];
const StarRow = ({ cls = "h-4 w-4" }: { cls?: string }) => (
  <span className="inline-flex gap-0.5 text-[#F2A900]" role="img" aria-label="5 מתוך 5 כוכבים">
    {Array.from({ length: 5 }).map((_, j) => (
      <svg key={j} className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
    ))}
  </span>
);
const GoogleG = ({ cls = "h-5 w-5" }: { cls?: string }) => (
  <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);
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
      <main className="bg-white">
        <InnerHero
          crumbs={[
            { label: "ראשי", href: "/" },
            { label: "שירותים", href: "/#services" },
            { label: service.name },
          ]}
          title={service.h1}
          intro={service.intro}
          visual={
            iconSrc(service.slug) ? (
              <IconStage src={iconSrc(service.slug)!} alt={service.name} />
            ) : (
              <div className="grid aspect-square w-full max-w-[360px] place-items-center rounded-full bg-[radial-gradient(60%_60%_at_50%_45%,#fff_0%,#E3ECF2_70%,rgba(227,236,242,0)_100%)] text-[120px]">{service.icon}</div>
            )
          }
        />

        <div className="mx-auto grid max-w-[1240px] gap-10 px-5 pb-20 md:px-7 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
          <div className="order-2 min-w-0 space-y-16 md:space-y-20 lg:order-1">
            {/* Benefits */}
            <section aria-label={service.name}>
              <CheckPanel items={service.benefits} />
            </section>

            {/* Process */}
            <section aria-labelledby="process-title">
              <SectionTitle id="process-title">איך אנחנו עובדים</SectionTitle>
              <ol className="relative space-y-3">
                <span aria-hidden="true" className="absolute bottom-8 right-[27px] top-8 w-[2px] bg-gradient-to-b from-water/40 via-water/25 to-transparent" />
                {service.process.map((step, i) => (
                  <li key={i} className="relative grid grid-cols-[56px_1fr] gap-4 md:gap-5">
                    <span className="relative z-[1] grid h-14 w-14 place-items-center rounded-full border-4 border-white bg-ink font-heading text-[20px] font-black text-white shadow-[0_10px_20px_-10px_rgba(11,31,58,.6)]">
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

            {/* Technologies */}
            <section aria-labelledby="tech-title">
              <SectionTitle id="tech-title" sub="אנחנו משתמשים אך ורק בציוד מקצועי מהחברות המובילות בעולם">
                הציוד והטכנולוגיות שלנו
              </SectionTitle>
              <div className="grid gap-4 md:grid-cols-2">
                {service.technologies.map((tech, i) => (
                  <div key={i} className="group rounded-[22px] border border-[rgba(11,31,58,.08)] bg-white p-6 shadow-[0_24px_50px_-40px_rgba(11,31,58,.55)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_34px_60px_-38px_rgba(11,31,58,.6)]">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-heading text-[18px] font-black leading-snug text-ink">{tech.name}</h3>
                      <span className="shrink-0 rounded-full bg-[rgba(180,83,42,.1)] px-3 py-1 text-[12.5px] font-bold text-copper-deep">{tech.brand}</span>
                    </div>
                    <p className="mt-2.5 text-[15px] leading-[1.7] text-[#475569]">{tech.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQ */}
            <section aria-labelledby="faq-title">
              <SectionTitle id="faq-title">שאלות נפוצות</SectionTitle>
              <Faq items={service.faqs} />
            </section>

            {/* Google Reviews */}
            <section aria-labelledby="rev-title">
              <div className="mb-6 flex flex-wrap items-center gap-3 md:mb-8">
                <h2 id="rev-title" className="font-heading text-[clamp(1.6rem,2.6vw,2.3rem)] font-black leading-[1.15] text-ink">
                  מה לקוחות אומרים עלינו
                </h2>
                <span className="inline-flex items-center gap-2 rounded-xl border border-[rgba(11,31,58,.08)] bg-white px-3 py-1.5 shadow-[0_10px_24px_-18px_rgba(11,31,58,.5)]">
                  <GoogleG cls="h-4 w-4" />
                  <span className="text-[13px] font-bold text-ink">4.9 בגוגל</span>
                </span>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {reviews.map((review, i) => (
                  <figure
                    key={i}
                    className={`flex flex-col rounded-[22px] p-6 md:p-7 ${
                      i === 0 ? "bg-ink text-white md:col-span-2" : "border border-[rgba(11,31,58,.08)] bg-[#F4F7FA]"
                    }`}
                  >
                    {i === 0 && <span aria-hidden="true" className="block h-8 font-heading text-[80px] leading-[.7] text-copper">”</span>}
                    <blockquote className={i === 0 ? "text-[18px] font-bold leading-[1.65] md:text-[20px]" : "text-[15.5px] leading-[1.7] text-[#334155]"}>
                      {review.text}
                    </blockquote>
                    <figcaption className="mt-5 flex items-center gap-3">
                      <span aria-hidden="true" className={`grid h-10 w-10 place-items-center rounded-full font-heading font-black ${i === 0 ? "bg-white/10 text-copper-light" : "bg-[rgba(14,116,144,.12)] text-water"}`}>
                        {review.initial}
                      </span>
                      <span>
                        <span className="block font-heading text-[15px] font-black">{review.name}</span>
                        <StarRow cls="h-3.5 w-3.5" />
                      </span>
                      <GoogleG cls="mr-auto h-5 w-5" />
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <LeadCaptureBlock />

            {/* Related services */}
            {relatedServices.length > 0 && (
              <section aria-labelledby="rel-title">
                <SectionTitle id="rel-title">שירותים נוספים</SectionTitle>
                <div className="grid gap-4 sm:grid-cols-3">
                  {relatedServices.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/services/${s.slug}`}
                      className="group flex items-center gap-3 rounded-[20px] border border-[rgba(11,31,58,.08)] bg-white p-4 no-underline shadow-[0_20px_40px_-34px_rgba(11,31,58,.6)] transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-copper/40"
                    >
                      {iconSrc(s.slug) ? (
                        <img src={iconSrc(s.slug)!} alt="" loading="lazy" className="h-14 w-14 shrink-0 object-contain" />
                      ) : (
                        <span aria-hidden="true" className="grid h-14 w-14 shrink-0 place-items-center text-3xl">{s.icon}</span>
                      )}
                      <span className="flex-1 font-heading text-[16.5px] font-black leading-snug text-ink transition-colors group-hover:text-copper-deep">
                        {s.name}
                      </span>
                      <ArrowLeft className="h-4 w-4 shrink-0 text-copper transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          <div className="order-1 -mt-6 lg:order-2 lg:mt-0">
            <ContactAside
              items={[
                { icon: Clock, title: "30-60 דק'", text: "הגעה מהירה" },
                { icon: Shield, title: "עד שנה", text: "אחריות מלאה" },
                { icon: Award, title: "15+ שנה", text: "ניסיון" },
                { icon: Star, title: "98%", text: "שביעות רצון" },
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

export default ServicePage;
