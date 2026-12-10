import { cityPages } from "@/data/cities";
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

      <main className="container px-4 sm:px-6 py-14 md:py-24">
        <div className="mx-auto max-w-5xl">

          <div className="mb-10 md:mb-16 text-center">
            <h1 className="mb-4 md:mb-5 font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">אזורי שירות</h1>
            <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto">
              אנו מספקים שירותי אינסטלציה מקצועיים ומהירים בפריסה רחבה במרכז הארץ.
              בחרו את עירכם לקבלת פרטים נוספים ושירות אישי.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 mb-12 md:mb-16">
            {cityPages.map((city) => (
              <Link
                key={city.slug}
                to={`/city/${city.slug}`}
                className="group flex items-center gap-2 md:gap-3 rounded-xl border border-border bg-card p-3 md:p-4 transition-all duration-200 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md"
              >
                <MapPin className="h-4 w-4 md:h-5 md:w-5 flex-shrink-0 text-primary" />
                <span className="font-semibold text-sm md:text-base text-foreground group-hover:text-primary transition-colors">{city.name}</span>
              </Link>
            ))}
          </div>

          <div className="rounded-2xl bg-primary p-6 md:p-10 text-center text-primary-foreground">
            <h2 className="mb-3 text-xl md:text-2xl font-bold">לא מצאתם את העיר שלכם?</h2>
            <p className="mb-5 md:mb-6 opacity-80 text-sm md:text-base">צרו איתנו קשר עכשיו ובדקו אם אנחנו מגיעים גם אליכם.</p>
            <a
              href="tel:+972528126653"
              className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-8 font-bold text-accent-foreground transition-all hover:bg-accent/90 hover:shadow-lg"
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
