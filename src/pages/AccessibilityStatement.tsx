import { Helmet } from "react-helmet-async";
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
      <main className="py-16 bg-background min-h-screen" dir="rtl">
        <div className="container max-w-3xl px-4 sm:px-6">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">הצהרת נגישות</h1>
          <p className="text-muted-foreground mb-10">עדכון אחרון: {new Date().toLocaleDateString("he-IL")}</p>
          <div className="space-y-10 text-foreground/90 leading-relaxed">

            <section>
              <h2 className="font-heading text-xl font-bold text-foreground mb-3">מחויבותנו לנגישות</h2>
              <p>ואקנין אינסטלציה מחויבת לאפשר לכל אדם, לרבות אנשים עם מוגבלויות, להשתמש באתר בצורה נוחה ושוויונית. אנו פועלים להתאים את האתר לתקן הישראלי <strong>ת"י 5568</strong> ולהנחיות <strong>WCAG 2.1 ברמה AA</strong>.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-foreground mb-3">מה בוצע עד כה</h2>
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
              <h2 className="font-heading text-xl font-bold text-foreground mb-3">תפריט הנגישות</h2>
              <p>בכל עמוד מופיע כפתור נגישות בצד שמאל תחתון. לחיצה עליו פותחת תפריט להתאמת תצוגת האתר: שינוי גודל גופן, ניגודיות גבוהה, הדגשת קישורים, סמן מוגדל ועצירת אנימציות.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-foreground mb-3">דפדפנים נתמכים</h2>
              <p>האתר נבדק בדפדפנים: Chrome, Firefox, Safari ו-Edge בגרסאותיהם העדכניות, במחשב ובמכשיר נייד.</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-foreground mb-3">נתקלתם בבעיית נגישות?</h2>
              <p className="mb-4">אם נתקלתם בקושי כלשהו, נשמח לשמוע. אנו מתחייבים לטפל בכל פנייה תוך 14 ימי עסקים.</p>
              <div className="bg-primary/5 border border-primary/15 rounded-xl p-5 space-y-2">
                <p className="font-semibold text-foreground">רכז הנגישות: אבי ואקנין</p>
                <p>טלפון: <a href="tel:+972528126653" className="text-primary hover:underline font-semibold">052-8126653</a></p>
                <p>אימייל: <a href="mailto:info@vaknin-plumbing.co.il" className="text-primary hover:underline font-semibold">info@vaknin-plumbing.co.il</a></p>
              </div>
            </section>

            <section>
              <h2 className="font-heading text-xl font-bold text-foreground mb-3">הגשת תלונה לנציב</h2>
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
