import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <>
      <Helmet>
        <title>מדיניות פרטיות — ואקנין אינסטלציה</title>
        <meta name="description" content="מדיניות הפרטיות של ואקנין אינסטלציה." />
        <link rel="canonical" href="https://www.vakninplumber.co.il/privacy" />
      </Helmet>
      <Navbar />
      <main className="py-16 bg-background min-h-screen" dir="rtl">
        <div className="container max-w-3xl px-4 sm:px-6">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">מדיניות פרטיות</h1>
          <p className="text-muted-foreground mb-10">עדכון אחרון: {new Date().toLocaleDateString("he-IL")}</p>
          <div className="space-y-10 text-foreground/90 leading-relaxed">

            <section>
              <h2 className="font-heading text-xl font-bold text-foreground mb-3">1. כללי</h2>
              <p>ואקנין אינסטלציה, בניהולו של אבי ואקנין, מכבדת את פרטיותכם ומחויבת להגן על המידע האישי שלכם בהתאם לחוק הגנת הפרטיות, התשמ"א-1981.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-foreground mb-3">2. מידע שאנו אוספים</h2>
              <ul className="list-disc pr-6 space-y-2">
                <li><strong>מידע שאתם מוסרים:</strong> שם, מספר טלפון, כתובת דוא"ל והודעות דרך טופס יצירת הקשר.</li>
                <li><strong>מידע טכני:</strong> כתובת IP, סוג דפדפן, עמודים שנצפו ומשך הביקור.</li>
                <li><strong>עוגיות (Cookies):</strong> קבצים קטנים הנשמרים במכשירכם לשיפור חוויית הגלישה.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-foreground mb-3">3. שימוש במידע</h2>
              <ul className="list-disc pr-6 space-y-2">
                <li>חזרה ללקוחות ומתן שירותי אינסטלציה</li>
                <li>שיפור האתר והשירותים</li>
                <li>שליחת עדכונים בהסכמתכם בלבד</li>
                <li>עמידה בדרישות חוקיות</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-foreground mb-3">4. שיתוף מידע</h2>
              <p>אנו לא מוכרים או משכירים את מידעכם. ייתכן שנשתף מידע עם ספקי שירות טכנולוגי הפועלים מטעמנו תחת התחייבויות סודיות.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-foreground mb-3">5. אבטחת מידע</h2>
              <p>אנו נוקטים באמצעי אבטחה סבירים להגנה על מידעכם מפני גישה בלתי מורשית.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-foreground mb-3">6. זכויותיכם</h2>
              <ul className="list-disc pr-6 space-y-2">
                <li>עיון במידע האישי השמור אודותיכם</li>
                <li>תיקון מידע שגוי או לא מעודכן</li>
                <li>מחיקת מידע, בכפוף לדרישות חוקיות</li>
                <li>התנגדות לעיבוד מידע לצרכי שיווק ישיר</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-foreground mb-3">7. יצירת קשר</h2>
              <div className="bg-primary/5 border border-primary/15 rounded-xl p-5 space-y-2">
                <p className="font-semibold text-foreground">אבי ואקנין — ממונה הפרטיות</p>
                <p>טלפון: <a href="tel:+972528126653" className="text-primary hover:underline font-semibold">052-8126653</a></p>
                <p>אימייל: <a href="mailto:info@vaknin-plumbing.co.il" className="text-primary hover:underline font-semibold">info@vaknin-plumbing.co.il</a></p>
              </div>
            </section>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default PrivacyPolicy;
