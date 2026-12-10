import { cityPages } from "@/data/cities";
import { PageHero } from "@/components/inner/Inner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { MapPin } from "lucide-react";

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "אזורי שירות אינסטלציה — ואקנין אינסטלציה",
  "url": "https://www.vakninplumber.co.il/cities",
  "description": "כל אזורי השירות של ואקנין אינסטלציה באזור המרכז",
  "itemListElement": [
    {"@type": "ListItem", "position": 1, "name": "אינסטלטור בתל אביב", "url": "https://www.vakninplumber.co.il/city/tel-aviv"},
    {"@type": "ListItem", "position": 2, "name": "אינסטלטור ברמת גן", "url": "https://www.vakninplumber.co.il/city/ramat-gan"},
    {"@type": "ListItem", "position": 3, "name": "אינסטלטור בגבעתיים", "url": "https://www.vakninplumber.co.il/city/givatayim"},
    {"@type": "ListItem", "position": 4, "name": "אינסטלטור בפתח תקווה", "url": "https://www.vakninplumber.co.il/city/petah-tikva"},
    {"@type": "ListItem", "position": 5, "name": "אינסטלטור בבני ברק", "url": "https://www.vakninplumber.co.il/city/bnei-brak"},
    {"@type": "ListItem", "position": 6, "name": "אינסטלטור בחולון", "url": "https://www.vakninplumber.co.il/city/holon"},
    {"@type": "ListItem", "position": 7, "name": "אינסטלטור בבת ים", "url": "https://www.vakninplumber.co.il/city/bat-yam"},
    {"@type": "ListItem", "position": 8, "name": "אינסטלטור בראשון לציון", "url": "https://www.vakninplumber.co.il/city/rishon-lezion"},
    {"@type": "ListItem", "position": 9, "name": "אינסטלטור בנתניה", "url": "https://www.vakninplumber.co.il/city/netanya"},
    {"@type": "ListItem", "position": 10, "name": "אינסטלטור בהרצליה", "url": "https://www.vakninplumber.co.il/city/herzliya"}
  ]
};

const AllCities = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>אזורי שירות אינסטלציה - כל הערים | ואקנין אינסטלציה</title>
        <meta name="description" content="צפו בכל אזורי השירות שלנו. אנו מספקים שירותי אינסטלציה מקצועיים בתל אביב, רמת גן, גבעתיים, פתח תקווה וערים רבות נוספות באזור המרכז." />
        <link rel="canonical" href="https://www.vakninplumber.co.il/cities" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="he_IL" />
        <meta property="og:site_name" content="ואקנין אינסטלציה" />
        <meta property="og:title" content="אזורי שירות — ואקנין אינסטלציה" />
        <meta property="og:description" content="שירותי אינסטלציה מקצועיים בתל אביב, רמת גן, גבעתיים, פתח תקווה וערים רבות באזור המרכז." />
        <meta property="og:url" content="https://www.vakninplumber.co.il/cities" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="אזורי שירות — ואקנין אינסטלציה" />
        <meta name="twitter:description" content="שירותי אינסטלציה מקצועיים בתל אביב, רמת גן, גבעתיים, פתח תקווה וערים רבות באזור המרכז." />
        <script type="application/ld+json">{JSON.stringify(itemListSchema)}</script>
      </Helmet>

      <Navbar />

      <main>
        <PageHero
          center
          title="אזורי שירות"
          intro={<>אנו מספקים שירותי אינסטלציה מקצועיים ומהירים בפריסה רחבה במרכז הארץ.{" "}בחרו את עירכם לקבלת פרטים נוספים ושירות אישי.</>}
        />
        <div className="mx-auto max-w-5xl px-5 pb-16 md:px-7 md:pb-24">

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 mb-12 md:mb-16">
            {cityPages.map((city) => (
              <Link
                key={city.slug}
                to={`/city/${city.slug}`}
                className="group flex items-center gap-2.5 rounded-2xl border border-[rgba(11,31,58,.08)] bg-white p-3.5 no-underline shadow-[0_18px_36px_-30px_rgba(11,31,58,.6)] transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-copper/40 md:p-4"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[rgba(14,116,144,.1)] text-water"><MapPin className="h-4 w-4" aria-hidden="true" /></span>
                <span className="font-semibold text-sm md:text-base text-ink group-hover:text-copper-deep transition-colors">{city.name}</span>
              </Link>
            ))}
          </div>

          <div className="rounded-[28px] bg-ink p-8 md:p-12 text-center text-white">
            <h2 className="mb-3 font-heading text-[clamp(1.5rem,2.6vw,2.2rem)] font-black text-white">לא מצאתם את העיר שלכם?</h2>
            <p className="mb-6 text-[16px] text-[#B9C8DA]">צרו איתנו קשר עכשיו ובדקו אם אנחנו מגיעים גם אליכם.</p>
            <a
              href="tel:+972528126653"
              className="btn btn-call btn-lg"
            >
              התקשרו עכשיו: 052-8126653
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AllCities;
