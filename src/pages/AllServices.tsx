import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicesSection from "@/components/ServicesSection";
import { Helmet } from "react-helmet-async";

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "שירותי אינסטלציה — ואקנין אינסטלציה",
  "url": "https://www.vakninplumber.co.il/services",
  "description": "מגוון שירותי האינסטלציה המקצועיים של ואקנין אינסטלציה",
  "itemListElement": [
    {"@type": "ListItem", "position": 1, "name": "פתיחת סתימות", "url": "https://www.vakninplumber.co.il/services/drain-cleaning"},
    {"@type": "ListItem", "position": 2, "name": "צילום קווי ביוב", "url": "https://www.vakninplumber.co.il/services/sewer-camera-inspection"},
    {"@type": "ListItem", "position": 3, "name": "תיקון והחלפת צנרת", "url": "https://www.vakninplumber.co.il/services/pipe-repair"},
    {"@type": "ListItem", "position": 4, "name": "תיקון דוד שמש ודוד חשמלי", "url": "https://www.vakninplumber.co.il/services/water-heater-service"},
    {"@type": "ListItem", "position": 5, "name": "תיקון שירותים ואסלות", "url": "https://www.vakninplumber.co.il/services/toilet-repair"},
    {"@type": "ListItem", "position": 6, "name": "התקנת ותיקון ברזים", "url": "https://www.vakninplumber.co.il/services/faucet-installation"},
    {"@type": "ListItem", "position": 7, "name": "אינסטלציה לאמבטיה ומקלחת", "url": "https://www.vakninplumber.co.il/services/bathroom-plumbing-service"},
    {"@type": "ListItem", "position": 8, "name": "אינסטלציה למטבח", "url": "https://www.vakninplumber.co.il/services/kitchen-plumbing-service"},
    {"@type": "ListItem", "position": 9, "name": "תיקון ביוב וצנרת ראשית", "url": "https://www.vakninplumber.co.il/services/sewer-repair"},
    {"@type": "ListItem", "position": 10, "name": "שירות חירום 24/7", "url": "https://www.vakninplumber.co.il/services/emergency-plumbing-service"}
  ]
};

const AllServices = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>שירותי אינסטלציה מקצועיים - כל השירותים | ואקנין אינסטלציה</title>
        <meta name="description" content="צפו במגוון המלא של שירותי האינסטלציה שלנו: תיקון נזילות, פתיחת סתימות, תיקון דודי שמש, החלפת צנרת ועוד. שירות מקצועי עם טכנולוגיות מתקדמות." />
        <link rel="canonical" href="https://www.vakninplumber.co.il/services" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="he_IL" />
        <meta property="og:site_name" content="ואקנין אינסטלציה" />
        <meta property="og:title" content="שירותי אינסטלציה מקצועיים — ואקנין אינסטלציה" />
        <meta property="og:description" content="מגוון שירותי האינסטלציה שלנו: תיקון נזילות, פתיחת סתימות, תיקון דודי שמש, החלפת צנרת ועוד." />
        <meta property="og:url" content="https://www.vakninplumber.co.il/services" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="שירותי אינסטלציה מקצועיים — ואקנין אינסטלציה" />
        <meta name="twitter:description" content="מגוון שירותי האינסטלציה שלנו: תיקון נזילות, פתיחת סתימות, תיקון דודי שמש, החלפת צנרת ועוד." />
        <script type="application/ld+json">{JSON.stringify(itemListSchema)}</script>
      </Helmet>

      <Navbar />

      <main className="py-14 md:py-24">
        <div className="container px-4 sm:px-6 mb-10 md:mb-16">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4 md:mb-5 font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">מגוון שירותי האינסטלציה שלנו</h1>
            <p className="text-base md:text-xl text-muted-foreground">
              אנו מספקים פתרונות מקצועיים לכל בעיית אינסטלציה, החל מתיקונים קלים ועד לפרויקטים
              מורכבים עם ציוד מתקדם וסטנדרט עבודה גבוה.
            </p>
          </div>
        </div>

        <ServicesSection showAll />
      </main>

      <Footer />
    </div>
  );
};

export default AllServices;
