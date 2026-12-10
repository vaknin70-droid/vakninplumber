import { Helmet } from "react-helmet-async";
import { PageHero } from "@/components/inner/Inner";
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
      <main className="min-h-screen bg-white" dir="rtl">
        <PageHero title="מדיניות פרטיות" intro={<>עדכון אחרון: {new Date().toLocaleDateString("he-IL")}</>} />
        <div className="mx-auto max-w-3xl px-5 pb-20 md:px-7">
          <div className="space-y-6 text-[16.5px] leading-[1.8] text-[#334155] [&_li::marker]:text-copper [&_section]:rounded-[22px] [&_section]:border [&_section]:border-[rgba(11,31,58,.07)] [&_section]:bg-white [&_section]:p-6 [&_section]:shadow-[0_20px_44px_-38px_rgba(11,31,58,.55)] md:[&_section]:p-8 [&_strong]:text-ink">

            <section>
              <h2 className="mb-3 font-heading text-[21px] font-black text-ink">1. כללי</h2>
              <p>ואקנין אינסטלציה, בניהולו של אבי ואקנין, מכבדת את פרטיותכם ומחויבת להגן על המידע האישי שלכם בהתאם לחוק הגנת הפרטיות, התשמ"א-1981.</p>
            </section>

            <section>
              <h2 className="mb-3 font-heading text-[21px] font-black text-ink">2. מידע שאנו אוספים</h2>
              <ul className="list-disc pr-6 space-y-2">
                <li><strong>מידע שאתם מוסרים:</strong> שם, מספר טלפון, כתובת דוא"ל והודעות דרך טופס יצירת הקשר.</li>
                <li><strong>מידע טכני:</strong> כתובת IP, סוג דפדפן, עמודים שנצפו ומשך הביקור.</li>
                <li><strong>עוגיות (Cookies):</strong> קבצים קטנים הנשמרים במכשירכם לשיפור חוויית הגלישה.</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 font-heading text-[21px] font-black text-ink">3. שימוש במידע</h2>
              <ul className="list-disc pr-6 space-y-2">
                <li>חזרה ללקוחות ומתן שירותי אינסטלציה</li>
                <li>שיפור האתר והשירותים</li>
                <li>שליחת עדכונים בהסכמתכם בלבד</li>
                <li>עמידה בדרישות חוקיות</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 font-heading text-[21px] font-black text-ink">4. שיתוף מידע</h2>
              <p>אנו לא מוכרים או משכירים את מידעכם. ייתכן שנשתף מידע עם ספקי שירות טכנולוגי הפועלים מטעמנו תחת התחייבויות סודיות.</p>
            </section>

            <section>
              <h2 className="mb-3 font-heading text-[21px] font-black text-ink">5. אבטחת מידע</h2>
              <p>אנו נוקטים באמצעי אבטחה סבירים להגנה על מידעכם מפני גישה בלתי מורשית.</p>
            </section>

            <section>
              <h2 className="mb-3 font-heading text-[21px] font-black text-ink">6. זכויותיכם</h2>
              <ul className="list-disc pr-6 space-y-2">
                <li>עיון במידע האישי השמור אודותיכם</li>
                <li>תיקון מידע שגוי או לא מעודכן</li>
                <li>מחיקת מידע, בכפוף לדרישות חוקיות</li>
                <li>התנגדות לעיבוד מידע לצרכי שיווק ישיר</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 font-heading text-[21px] font-black text-ink">7. יצירת קשר</h2>
              <div className="mt-2 space-y-2 rounded-2xl bg-ink p-6 text-[#B9C8DA] [&_a]:!text-copper-light">
                <p className="font-heading text-[18px] font-black text-white">אבי ואקנין — ממונה הפרטיות</p>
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
