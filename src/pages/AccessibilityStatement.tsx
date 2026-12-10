import { Helmet } from "react-helmet-async";
import { PageHero } from "@/components/inner/Inner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const AccessibilityStatement = () => {
  return (
    <>
      <Helmet>
        <title>הצהרת נגישות — ואקנין אינסטלציה</title>
        <meta name="description" content="הצהרת הנגישות של ואקנין אינסטלציה." />
        <link rel="canonical" href="https://www.vakninplumber.co.il/accessibility" />
      </Helmet>
      <Navbar />
      <main className="min-h-screen bg-white" dir="rtl">
        <PageHero title="הצהרת נגישות" intro={<>עדכון אחרון: {new Date().toLocaleDateString("he-IL")}</>} />
        <div className="mx-auto max-w-3xl px-5 pb-20 md:px-7">
          <div className="space-y-6 text-[16.5px] leading-[1.8] text-[#334155] [&_li::marker]:text-copper [&_section]:rounded-[22px] [&_section]:border [&_section]:border-[rgba(11,31,58,.07)] [&_section]:bg-white [&_section]:p-6 [&_section]:shadow-[0_20px_44px_-38px_rgba(11,31,58,.55)] md:[&_section]:p-8 [&_strong]:text-ink">

            <section>
              <h2 className="mb-3 font-heading text-[21px] font-black text-ink">מחויבותנו לנגישות</h2>
              <p>ואקנין אינסטלציה מחויבת לאפשר לכל אדם, לרבות אנשים עם מוגבלויות, להשתמש באתר בצורה נוחה ושוויונית. אנו פועלים להתאים את האתר לתקן הישראלי <strong>ת"י 5568</strong> ולהנחיות <strong>WCAG 2.1 ברמה AA</strong>.</p>
            </section>

            <section>
              <h2 className="mb-3 font-heading text-[21px] font-black text-ink">מה בוצע עד כה</h2>
              <ul className="list-disc pr-6 space-y-2">
                <li>תפריט נגישות מובנה הזמין בכל עמוד (כפתור נגישות בצד שמאל למטה)</li>
                <li>אפשרות לשינוי גודל גופן, הגדלת ניגודיות, הדגשת קישורים ועצירת אנימציות</li>
                <li>תמיכה בניווט מלא באמצעות מקלדת בלבד</li>
                <li>תגיות alt לכל התמונות המשמעותיות</li>
                <li>מבנה כותרות היררכי ונכון (H1-H6)</li>
                <li>ניגודיות צבעים מספקת בין טקסט לרקע</li>
                <li>תמיכה בקוראי מסך (NVDA, JAWS, VoiceOver)</li>
                <li>אתר רספונסיבי המותאם למכשירים ניידים וטאבלטים</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 font-heading text-[21px] font-black text-ink">תפריט הנגישות</h2>
              <p>בכל עמוד מופיע כפתור נגישות בצד שמאל תחתון. לחיצה עליו פותחת תפריט להתאמת תצוגת האתר: שינוי גודל גופן, ניגודיות גבוהה, הדגשת קישורים, סמן מוגדל ועצירת אנימציות.</p>
            </section>

            <section>
              <h2 className="mb-3 font-heading text-[21px] font-black text-ink">דפדפנים נתמכים</h2>
              <p>האתר נבדק בדפדפנים: Chrome, Firefox, Safari ו-Edge בגרסאותיהם העדכניות, במחשב ובמכשיר נייד.</p>
            </section>

            <section>
              <h2 className="mb-3 font-heading text-[21px] font-black text-ink">נתקלתם בבעיית נגישות?</h2>
              <p className="mb-4">אם נתקלתם בקושי כלשהו, נשמח לשמוע. אנו מתחייבים לטפל בכל פנייה תוך 14 ימי עסקים.</p>
              <div className="mt-2 space-y-2 rounded-2xl bg-ink p-6 text-[#B9C8DA] [&_a]:!text-copper-light">
                <p className="font-heading text-[18px] font-black text-white">רכז הנגישות: אבי ואקנין</p>
                <p>טלפון: <a href="tel:+972528126653" className="text-primary hover:underline font-semibold">052-8126653</a></p>
                <p>אימייל: <a href="mailto:info@vaknin-plumbing.co.il" className="text-primary hover:underline font-semibold">info@vaknin-plumbing.co.il</a></p>
              </div>
            </section>

            <section>
              <h2 className="mb-3 font-heading text-[21px] font-black text-ink">הגשת תלונה לנציב</h2>
              <p>אם לא קיבלתם מענה מספק, ניתן לפנות לנציב שוויון זכויות לאנשים עם מוגבלות במשרד המשפטים.</p>
            </section>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default AccessibilityStatement;
