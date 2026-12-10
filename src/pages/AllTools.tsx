import { PageHero } from "@/components/inner/Inner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToolsSection from "@/components/ToolsSection";
import { Helmet } from "react-helmet-async";
import { Wrench, Sparkles } from "lucide-react";

const AllTools = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>כלים מקצועיים לאבחון ותיקון — ואקנין אינסטלציה</title>
        <meta name="description" content="השתמשו בכלים המקצועיים שלנו בחינם: מחשבון עלויות, אבחון תקלות, ובדיקת חירום." />
        <link rel="canonical" href="https://www.vakninplumber.co.il/tools" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="he_IL" />
        <meta property="og:site_name" content="ואקנין אינסטלציה" />
        <meta property="og:title" content="כלים מקצועיים לאבחון ותיקון — ואקנין אינסטלציה" />
        <meta property="og:description" content="השתמשו בכלים המקצועיים שלנו בחינם: מחשבון עלויות, אבחון תקלות, ובדיקת חירום." />
        <meta property="og:url" content="https://www.vakninplumber.co.il/tools" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="כלים מקצועיים לאבחון ותיקון — ואקנין אינסטלציה" />
        <meta name="twitter:description" content="השתמשו בכלים המקצועיים שלנו בחינם: מחשבון עלויות, אבחון תקלות, ובדיקת חירום." />
      </Helmet>
      
      <Navbar />
      
      <main>
        <PageHero
          center
          title={<>מרכז הכלים המקצועי<span className="hl">של ואקנין אינסטלציה</span></>}
          intro="ריכזנו עבורכם את כל הכלים הדרושים כדי להבין את הבעיה ולהעריך עלויות — הכל בחינם."
          bottom="hsl(var(--secondary))"
        />

        {/* Tools Grid Section */}
        <div className="bg-secondary relative z-20 pb-20">
          <ToolsSection hideHeader={true} />
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default AllTools;
