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
        {/* Premium Tools Hero */}
        <section className="relative pt-28 pb-28 md:pt-32 md:pb-36 overflow-hidden bg-primary-dark text-primary-foreground">
          {/* Abstract background shapes */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] bg-primary/30 rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/3 w-[600px] h-[600px] bg-accent/20 rounded-full blur-3xl opacity-50" />
          
          <div className="container relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black mb-6 leading-tight drop-shadow-lg">
                מרכז הכלים המקצועי
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-300">
                  של ואקנין אינסטלציה
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-primary-foreground/80 leading-relaxed max-w-2xl mx-auto font-medium">
                ריכזנו עבורכם את כל הכלים הדרושים כדי להבין את הבעיה ולהעריך עלויות — הכל בחינם.
              </p>
            </div>
          </div>
          
          {/* Bottom curve */}
          <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20">
            <svg className="relative block w-[calc(100%+1.3px)] h-[80px] md:h-[120px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,121.3,201.27,112.5,242.06,107.56,282.72,83.05,321.39,56.44Z" className="fill-[#f8fafc]"></path>
            </svg>
          </div>
        </section>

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
