import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { PageHero } from "@/components/inner/Inner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import LeadCaptureBlock from "@/components/LeadCaptureBlock";
import { categories, articles } from "@/data/articles";

const CategoryPage = () => {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const category = categories.find((c) => c.slug === categorySlug);

  if (!category) return <Navigate to="/knowledge" replace />;

  const catArticles = articles.filter((a) => a.categorySlug === categorySlug);

  return (
    <>
      <Helmet>
        <title>{category.name} — מדריכים מקצועיים | ואקנין אינסטלציה</title>
        <meta name="description" content={category.description} />
        <link rel="canonical" href={`https://www.vakninplumber.co.il/knowledge/${categorySlug}`} />
        <meta property="og:title" content={`${category.name} — מדריכים מקצועיים | ואקנין אינסטלציה`} />
        <meta property="og:description" content={category.description} />
        <meta property="og:url" content={`https://www.vakninplumber.co.il/knowledge/${categorySlug}`} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="he_IL" />
      </Helmet>
      <Navbar />
      <main className="bg-white">
        <PageHero
          crumbs={[
            { label: "ראשי", href: "/" },
            { label: "מרכז הידע", href: "/knowledge" },
            { label: category.name },
          ]}
          eyebrow={<span className="mb-3 block text-5xl">{category.icon}</span>}
          title={category.name}
          intro={category.description}
        />
        <div className="mx-auto max-w-[1240px] px-5 pb-20 md:px-7">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
          {catArticles.map((article) => (
            <Link
              key={article.slug}
              to={`/knowledge/${categorySlug}/${article.slug}`}
              className="group rounded-[22px] border border-[rgba(11,31,58,.08)] bg-white p-6 no-underline shadow-[0_24px_50px_-40px_rgba(11,31,58,.55)] transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-copper/40"
            >
              <h2 className="mb-2 line-clamp-2 font-heading text-[19px] font-black leading-snug text-ink transition-colors group-hover:text-copper-deep">
                {article.h1}
              </h2>
              <p className="line-clamp-3 text-[15px] leading-[1.7] text-[#475569]">{article.intro}</p>
              <span className="mt-4 inline-block text-[15px] font-bold text-copper-deep">קראו עוד →</span>
            </Link>
          ))}
        </div>

        {/* Link to other categories */}
        <section className="mb-16">
          <h2 className="mb-5 font-heading text-[clamp(1.5rem,2.4vw,2rem)] font-black text-ink">קטגוריות נוספות</h2>
          <div className="flex flex-wrap gap-3">
            {categories
              .filter((c) => c.slug !== categorySlug)
              .map((c) => (
                <Link
                  key={c.slug}
                  to={`/knowledge/${c.slug}`}
                  className="rounded-full border border-[rgba(11,31,58,.1)] bg-white px-4 py-2 text-[15px] font-semibold text-ink no-underline transition-colors hover:border-copper/40 hover:text-copper-deep"
                >
                  {c.icon} {c.name}
                </Link>
              ))}
          </div>
        </section>

        <LeadCaptureBlock />
        </div>
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
};

export default CategoryPage;
