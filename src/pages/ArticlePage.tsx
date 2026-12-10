import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { PageHero, SectionTitle, Faq } from "@/components/inner/Inner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import LeadCaptureBlock from "@/components/LeadCaptureBlock";
import { categories, articles } from "@/data/articles";

const ArticlePage = () => {
  const { categorySlug, articleSlug } = useParams<{ categorySlug: string; articleSlug: string }>();
  const article = articles.find((a) => a.slug === articleSlug && a.categorySlug === categorySlug);
  const category = categories.find((c) => c.slug === categorySlug);

  if (!article || !category) return <Navigate to="/knowledge" replace />;

  const related = articles.filter((a) => article.relatedSlugs.includes(a.slug));

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.h1,
    description: article.metaDescription,
    author: { "@type": "Organization", name: "ואקנין אינסטלציה" },
    publisher: { "@type": "Organization", name: "ואקנין אינסטלציה" },
    mainEntityOfPage: `https://www.vakninplumber.co.il/knowledge/${categorySlug}/${articleSlug}`,
  };

  return (
    <>
      <Helmet>
        <title>{article.title}</title>
        <meta name="description" content={article.metaDescription} />
        <link rel="canonical" href={`https://www.vakninplumber.co.il/knowledge/${categorySlug}/${articleSlug}`} />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.metaDescription} />
        <meta property="og:url" content={`https://www.vakninplumber.co.il/knowledge/${categorySlug}/${articleSlug}`} />
        <meta property="og:type" content="article" />
        <meta property="og:locale" content="he_IL" />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
      </Helmet>
      <Navbar />
      <main className="bg-white">
        <PageHero
          crumbs={[
            { label: "ראשי", href: "/" },
            { label: "מרכז הידע", href: "/knowledge" },
            { label: category.name, href: `/knowledge/${categorySlug}` },
            { label: article.h1 },
          ]}
          title={article.h1}
          intro={article.intro}
        />

        <article className="mx-auto max-w-3xl px-5 pb-20 md:px-7">
          {/* Steps */}
          <ol className="relative mb-16 space-y-3">
            <span aria-hidden="true" className="absolute bottom-8 right-[23px] top-8 w-[2px] bg-gradient-to-b from-water/40 via-water/25 to-transparent" />
            {article.steps.map((step, i) => (
              <li key={i} className="relative grid grid-cols-[48px_1fr] gap-4">
                <span aria-hidden="true" className="relative z-[1] grid h-12 w-12 place-items-center rounded-full border-4 border-white bg-ink font-heading text-[18px] font-black text-white shadow-[0_10px_20px_-10px_rgba(11,31,58,.6)]">
                  {i + 1}
                </span>
                <section className="rounded-[20px] bg-[#F4F7FA] px-5 py-4 md:px-6 md:py-5">
                  <h2 className="font-heading text-[18px] font-black leading-snug text-ink md:text-[20px]">{step.title}</h2>
                  <p className="mt-1.5 text-[15.5px] leading-[1.75] text-[#475569] md:text-[16.5px]">{step.content}</p>
                </section>
              </li>
            ))}
          </ol>

          {/* FAQ */}
          {article.faqs.length > 0 && (
            <section className="mb-16">
              <SectionTitle>שאלות נפוצות</SectionTitle>
              <Faq items={article.faqs} />
            </section>
          )}

          <LeadCaptureBlock />

          {/* Related articles */}
          {related.length > 0 && (
            <section className="mt-16">
              <SectionTitle>מאמרים קשורים</SectionTitle>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    to={`/knowledge/${r.categorySlug}/${r.slug}`}
                    className="group rounded-[20px] border border-[rgba(11,31,58,.08)] bg-white p-5 no-underline shadow-[0_20px_40px_-34px_rgba(11,31,58,.6)] transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-copper/40"
                  >
                    <span className="text-[13px] font-bold text-water">{r.category}</span>
                    <h3 className="mt-1 line-clamp-2 font-heading text-[17px] font-black leading-snug text-ink transition-colors group-hover:text-copper-deep">
                      {r.h1}
                    </h3>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
};

export default ArticlePage;
