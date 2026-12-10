import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import PrecisionSection from "@/components/PrecisionSection";
import LeadingBrandsSection from "@/components/LeadingBrandsSection";
import GallerySection from "@/components/GallerySection";
import WhyChooseUs from "@/components/WhyChooseUs";
import ReviewsSection from "@/components/ReviewsSection";
import CTASection from "@/components/CTASection";
import BlogSection from "@/components/BlogSection";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import AccessibilityWidget from "@/components/AccessibilityWidget";
import PipeRail from "@/components/brand/PipeRail";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.vakninplumber.co.il/#organization",
  "name": "ואקנין אינסטלציה",
  "url": "https://www.vakninplumber.co.il",
  "logo": {
    "@type": "ImageObject",
    "url": "https://www.vakninplumber.co.il/logo-kv.png",
    "width": 200,
    "height": 60
  },
  "image": "https://www.vakninplumber.co.il/kobi.png",
  "description": "ואקנין אינסטלציה — מומחים לפתרון תקלות מים וביוב מורכבות מעל 20 שנה. שירות חירום 24/7 באזור המרכז.",
  "telephone": "+972-52-8126653",
  "email": "info@vakninplumber.co.il",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "אזור המרכז",
    "addressRegion": "מרכז",
    "addressCountry": "IL"
  },
  "areaServed": {
    "@type": "State",
    "name": "מרכז ישראל"
  },
  "sameAs": [
    "https://wa.me/972528126653"
  ]
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Plumber",
  "@id": "https://www.vakninplumber.co.il/#localbusiness",
  "name": "ואקנין אינסטלציה",
  "url": "https://www.vakninplumber.co.il",
  "image": "https://www.vakninplumber.co.il/kobi.png",
  "logo": "https://www.vakninplumber.co.il/logo-kv.png",
  "description": "שירותי אינסטלציה מקצועיים — פתיחת סתימות, תיקון נזילות, תיקון דוד שמש, צילום קווי ביוב ועוד. שירות חירום 24/7 באזור המרכז.",
  "telephone": "+972-52-8126653",
  "email": "info@vakninplumber.co.il",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "אזור המרכז",
    "addressRegion": "מרכז",
    "addressCountry": "IL"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 32.0853,
    "longitude": 34.7818
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Sunday"],
      "opens": "07:00",
      "closes": "21:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Friday"],
      "opens": "07:00",
      "closes": "14:00"
    }
  ],
  "availableLanguage": "Hebrew",
  "currenciesAccepted": "ILS",
  "paymentAccepted": "Cash, Credit Card",
  "priceRange": "₪₪",
  "areaServed": [
    "תל אביב", "רמת גן", "גבעתיים", "פתח תקווה", "בני ברק",
    "הרצליה", "רעננה", "כפר סבא", "נתניה", "ראשון לציון"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "שירותי אינסטלציה",
    "itemListElement": [
      {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "פתיחת סתימות"}},
      {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "תיקון נזילות מים"}},
      {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "צילום קווי ביוב"}},
      {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "תיקון דוד שמש"}},
      {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "תיקון שירותים ואסלות"}},
      {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "שירות חירום 24/7"}}
    ]
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "120",
    "bestRating": "5"
  }
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.vakninplumber.co.il/#website",
  "name": "ואקנין אינסטלציה",
  "url": "https://www.vakninplumber.co.il",
  "inLanguage": "he-IL",
  "publisher": {
    "@id": "https://www.vakninplumber.co.il/#organization"
  },
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://www.vakninplumber.co.il/search?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
};

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>ואקנין אינסטלציה — אינסטלטור מקצועי 24/7 | פתיחת סתימות, נזילות, דוד שמש</title>
        <meta name="description" content="ואקנין אינסטלציה — שירות אינסטלציה מקצועי ומהיר באזור המרכז. פתיחת סתימות, תיקון נזילות, דוד שמש, שירות חירום 24/7. מעל 20 שנות ניסיון. התקשרו עכשיו: 052-8126653" />
        <link rel="canonical" href="https://www.vakninplumber.co.il/" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="he_IL" />
        <meta property="og:site_name" content="ואקנין אינסטלציה" />
        <meta property="og:title" content="ואקנין אינסטלציה — אינסטלטור מקצועי 24/7" />
        <meta property="og:description" content="שירות אינסטלציה מקצועי ומהיר באזור המרכז. פתיחת סתימות, תיקון נזילות, דוד שמש וחירום 24/7. מעל 20 שנות ניסיון." />
        <meta property="og:url" content="https://www.vakninplumber.co.il/" />
        <meta property="og:image" content="https://www.vakninplumber.co.il/kobi.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="ואקנין אינסטלציה — אינסטלטור מקצועי 24/7" />
        <meta name="twitter:description" content="שירות אינסטלציה מקצועי ומהיר באזור המרכז. פתיחת סתימות, תיקון נזילות, דוד שמש וחירום 24/7." />
        <meta name="twitter:image" content="https://www.vakninplumber.co.il/kobi.png" />
        <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
      </Helmet>
      <Navbar />
      <main className="relative">
        <PipeRail />
        <HeroSection />
        <ServicesSection />
        <WhyChooseUs />
        <LeadingBrandsSection />
        <PrecisionSection />
        <GallerySection />
        <ReviewsSection />
        <BlogSection />
        <CTASection />
      </main>
      <Footer />
      <FloatingButtons />
      <AccessibilityWidget />
    </div>
  );
};

export default Index;
