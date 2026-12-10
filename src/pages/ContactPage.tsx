import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import { Helmet } from "react-helmet-async";
import FloatingButtons from "@/components/FloatingButtons";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Plumber",
  "@id": "https://www.vakninplumber.co.il/#localbusiness",
  "name": "ואקנין אינסטלציה",
  "url": "https://www.vakninplumber.co.il",
  "telephone": "+972-52-8126653",
  "email": "info@vakninplumber.co.il",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "אזור המרכז",
    "addressRegion": "מרכז",
    "addressCountry": "IL"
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
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+972-52-8126653",
    "contactType": "customer service",
    "availableLanguage": "Hebrew",
    "areaServed": "IL"
  }
};

const ContactPage = () => {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Helmet>
        <title>צור קשר - ואקנין אינסטלציה | ייעוץ, אבחון והצעת מחיר</title>
        <meta name="description" content="צרו קשר עם ואקנין אינסטלציה לקבלת ייעוץ, אבחון והצעת מחיר. זמינים בטלפון, בווטסאפ ובמייל לשירות מקצועי באזור המרכז." />
        <link rel="canonical" href="https://www.vakninplumber.co.il/contact" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="he_IL" />
        <meta property="og:site_name" content="ואקנין אינסטלציה" />
        <meta property="og:title" content="צור קשר — ואקנין אינסטלציה" />
        <meta property="og:description" content="צרו קשר לקבלת ייעוץ, אבחון והצעת מחיר. זמינים בטלפון, בווטסאפ ובמייל." />
        <meta property="og:url" content="https://www.vakninplumber.co.il/contact" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="צור קשר — ואקנין אינסטלציה" />
        <meta name="twitter:description" content="צרו קשר לקבלת ייעוץ, אבחון והצעת מחיר. זמינים בטלפון, בווטסאפ ובמייל." />
        <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
      </Helmet>

      <Navbar />

      <main className="flex-grow pt-0">
        <ContactSection />
      </main>

      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default ContactPage;
