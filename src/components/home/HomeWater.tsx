import { useEffect, useRef } from "react";
import "./home.css";
import { servicePages } from "@/data/services";
import { getRecentPosts } from "@/data/blog";
import drainIcon from "@/assets/icons/drain.webp";
import cameraIcon from "@/assets/icons/camera.webp";
import repairIcon from "@/assets/icons/repair.webp";
import { startHomeEffects } from "./homeEffects";

/* Homepage — "water" design, ported from the approved prototype.
   All copy is the site's original copy; services and posts come from the data files. */

const src = (i: any) => i?.src || i;

// order matters: the stream lands on the middle card
const topServices: { slug: string; icon: any }[] = [
  { slug: "drain-cleaning", icon: drainIcon },
  { slug: "sewer-camera-inspection", icon: cameraIcon },
  { slug: "pipe-repair", icon: repairIcon },
];

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
const WaIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" />
  </svg>
);
const ArrowLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
);
const ChevronLeft = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 18l-6-6 6-6" />
  </svg>
);
const GoogleG = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);
const Stars = () => (
  <span className="stars" role="img" aria-label="5 מתוך 5 כוכבים">
    {[0, 1, 2, 3, 4].map((i) => (
      <svg key={i} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ))}
  </span>
);

const benefits = [
  { title: "אחריות מלאה", text: "עבודה איכותית עם חומרים מהמותגים המובילים." },
  { title: "מחיר הוגן", text: "הצעת מחיר שקופה והסבר ברור לפני שמתחילים." },
  { title: "ציוד מתקדם", text: "טכנולוגיות וכלים מקצועיים לאבחון ולביצוע מדויק." },
  { title: "שירות מסודר", text: "מענה מהיר, תיאום ברור ועמידה בהתחייבויות." },
  { title: "ניסיון מוכח", text: "שנים של עבודת שטח, פתרונות מורכבים ולקוחות חוזרים." },
];

const brands = [
  { file: "geberit.png", alt: "Geberit", k: 2.3 },
  { file: "sp.svg", alt: "SP" },
  { file: "plasson.png", alt: "PLASSON" },
  { file: "huliot.svg", alt: "Huliot Group" },
  { file: "ridgid.png", alt: "RIDGID", k: 1.9 },
  { file: "rotenberger.png", alt: "Rothenberger", k: 3.1 },
  { file: "hansgrohe.svg", alt: "Hansgrohe" },
  { file: "grohe.png", alt: "Grohe", k: 1.9 },
];

const tech = [
  { href: "/technology/smart-cable", img: "cable.webp", title: "טכנולוגיית סמארט כבל לצנרת" },
  { href: "/technology/sewer-camera", img: "camera.webp", title: "צילום קווי ביוב וצנרת" },
  { href: "/technology/drain-equipment", img: "drain.webp", title: "ציוד פתיחת סתימות מקצועי" },
  { href: "/technology/ppr-solutions", img: "ppr.webp", title: "פתרונות PPR איכותיים" },
];

const gallery = [
  { img: "trench.webp", alt: "חפירת תשתיות ביוב עמוקות", label: "עבודות תשתית" },
  { img: "parking.webp", alt: "עבודות אינסטלציה מורכבות", label: "פתיחת סתימות" },
  { img: "machine.webp", alt: "ציוד מכני מתקדם בעבודות תשתית", label: "ציוד מקצועי" },
  { img: "excavator.webp", alt: "עבודות פיתוח עם ציוד הנדסי", label: "פרויקטי תשתית" },
  { img: "pipe.webp", alt: "צנרת ואקנין אינסטלציה", label: "עבודות צנרת" },
];

const reviews = [
  { name: "אופיר ישר", initial: "א", text: "ממליצה בחום על ואקנין אינסטלציה! שירות מקצועי, אמין ואדיב, עם יחס אישי וסבלני. אפשר להרגיש שמדובר בבעל מקצוע רציני שאכפת לו מהלקוחות ונותן שירות ברמה גבוהה. ממליצה מאוד לכל מי שמחפש אינסטלטור לסמוך עליו." },
  { name: "לי", initial: "ל", text: "ממליצה בחום על ואקנין אינסטלציה! איש מקצוע אמין, הגיע בזמן, ישר והגון. פתר את הבעיה במקצועיות רבה וגבה מחיר הוגן לחלוטין. מעבר לזה, הוא פשוט אדם נעים ושירותי. כיף שיש אנשי מקצוע כאלה!" },
  { name: "אברהם", initial: "א", text: "מקצועי מאוד עם ניסיון רב שנים. עובד נקי, מסודר וברמה גבוהה מאוד. שירות אמין ואדיב — ממליץ בחום!" },
];

const steps = [
  { title: "אבחון", text: "מבינים את הבעיה לפני שמתחילים לעבוד" },
  { title: "שקיפות", text: "הסבר ברור על הפתרון, החומרים והשלבים" },
  { title: "ביצוע", text: "עבודה נקייה עם גימור שמרגיש מקצועי" },
];

const pad = (n: number) => String(n).padStart(2, "0");

const CallButtons = () => (
  <div className="ctas">
    <a className="btn btn-call" href="tel:052-8126653">
      <PhoneIcon />
      התקשרו עכשיו
    </a>
    <a className="btn btn-wa" href="https://wa.me/972528126653" target="_blank" rel="noopener noreferrer">
      <WaIcon />
      שלחו וואטסאפ
    </a>
  </div>
);

const HomeWater = () => {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => (root.current ? startHomeEffects(root.current) : undefined), []);

  const services = topServices
    .map((t) => ({ ...t, data: servicePages.find((s) => s.slug === t.slug) }))
    .filter((s) => s.data);
  const posts = getRecentPosts(3);

  return (
    <div className="home2" ref={root}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap">
          <div className="hero-copy">
            <h1 id="hero-title" className="h1">
              <span className="l1">אינסטלציה</span> <span className="l2">שנגמרת</span> <span className="l3">בפעם הראשונה</span>
            </h1>
            <p className="lead">
              מגיעים מהר, עובדים נקי — ומסיימים את העבודה בפעם הראשונה. ואקנין אינסטלציה — מקצועיות, שקיפות ושקט נפשי מהרגע הראשון.
            </p>
            <CallButtons />
            <p className="sub">
              ייעוץ ראשוני ברור, עבודה נקייה בשטח ושימוש בחומרים ואביזרים של מותגים מובילים כדי לתת פתרון שמחזיקה לאורך זמן.
            </p>
          </div>
        </div>
        <img className="kobi" src="/kobi-portrait.webp" alt="קובי ואקנין" width={530} height={1439} {...{ fetchpriority: "high" }} />
        <div className="floor" aria-hidden="true" />
      </section>

      <section className="scene" id="services" aria-labelledby="svc-title">
        <video className="fallback" muted loop playsInline preload="none" poster="/media/pipe-poster.webp" aria-hidden="true" tabIndex={-1} />
        <canvas aria-hidden="true" />
        <div className="scene-head wrap">
          <h2 id="svc-title" className="h2">השירותים שלנו</h2>
        </div>
        <div className="cards">
          <div className="grid">
            {services.map((s, i) => (
              <article key={s.slug} className={`card${i === 1 ? " hit" : ""}`}>
                <img src={src(s.icon)} alt={s.data!.name} width={104} height={104} loading="lazy" />
                <h3>{s.data!.name}</h3>
                <p>{s.data!.intro.split(".")[0] + "."}</p>
                <a className="more" href={`/services/${s.slug}`}>
                  למידע נוסף
                  <ArrowLeft />
                </a>
              </article>
            ))}
          </div>
          <div className="all">
            <a href="/services">
              לכל שירותי האינסטלציה שלנו
              <ChevronLeft />
            </a>
          </div>
        </div>
      </section>

      <section className="deep" id="why-us" aria-labelledby="why-title">
        <div className="beam b1" aria-hidden="true" />
        <div className="beam b2" aria-hidden="true" />
        <div className="beam b3" aria-hidden="true" />
        <div className="bubbles" aria-hidden="true" />
        <div className="wrap">
          <div className="deep-head">
            <h2 id="why-title" className="h2">למה לקוחות מרגישים בטוחים לבחור בנו</h2>
            <p>כי אינסטלציה טובה היא לא רק לפתור תקלה, אלא לתת שירות מדויק, נקי ואמין מהשיחה הראשונה.</p>
          </div>
          <ul className="benefits">
            {benefits.map((b, i) => (
              <li key={b.title} className="benefit">
                <span className="n" aria-hidden="true">{pad(i + 1)}</span>
                <img src="/media/home/check.webp" alt="" width={84} height={84} loading="lazy" />
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="brands" id="brands" aria-labelledby="brands-title">
        <div className="wrap">
          <div className="brands-head">
            <h2 id="brands-title" className="h2">
              איכות מתחילה בבחירת <span>החומרים והציוד</span>
            </h2>
            <p>אנחנו בוחרים רק את המותגים שעוברים את מבחן השטח שלנו, כדי להבטיח לכם שקט נפשי לשנים קדימה.</p>
          </div>
          <ul className="logos">
            {brands.map((b) => (
              <li key={b.alt} className="rv">
                <img src={`/media/home/brands/${b.file}`} alt={b.alt} loading="lazy" style={b.k ? ({ "--k": b.k } as any) : undefined} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="prec" id="technology" aria-labelledby="prec-title">
        <div className="wrap">
          <div className="prec-head">
            <h2 id="prec-title" className="h2">
              פחות ניחושים, <span className="b">יותר דיוק</span>
            </h2>
            <p>הציוד המתקדם שלנו מאפשר לנו לראות מה שאחרים רק מנחשים, ולטפל בבעיה מהשורש במינימום הרס.</p>
          </div>
          <ul className="tech">
            {tech.map((t) => (
              <li key={t.href} className="rv">
                <a href={t.href}>
                  <div className="stage">
                    <img src={`/media/home/tech/${t.img}`} alt={t.title} loading="lazy" />
                  </div>
                  <div className="body">
                    <h3>{t.title}</h3>
                    <span className="go">
                      <ArrowLeft />
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="gal" id="gallery" aria-labelledby="gal-title">
        <div className="wrap">
          <div className="gal-head">
            <h2 id="gal-title" className="h2">העבודות שלנו</h2>
            <p>צפו בדוגמאות מפרויקטי האינסטלציה המקצועיים שלנו.</p>
          </div>
          <div className="bento">
            {gallery.map((g) => (
              <figure key={g.img} className="rv" tabIndex={0}>
                <img src={`/media/home/gal/${g.img}`} alt={g.alt} loading="lazy" />
                <figcaption>{g.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="rev" id="reviews" aria-labelledby="rev-title">
        <div className="wrap">
          <div className="rev-head">
            <div>
              <h2 id="rev-title" className="h2">מה הלקוחות אומרים</h2>
              <p>המלצות אמיתיות מלקוחות מרוצים.</p>
            </div>
            <span className="gbadge">
              <GoogleG />
              <b>4.9 בגוגל</b>
              <Stars />
            </span>
          </div>
          <div className="rev-grid">
            {reviews.map((r, i) => (
              <figure key={r.name} className={`quote rv${i === 0 ? " qlead" : ""}`}>
                {i === 0 && <span className="mark" aria-hidden="true">”</span>}
                <blockquote>{r.text}</blockquote>
                <figcaption className="who">
                  <span className="av" aria-hidden="true">{r.initial}</span>
                  <span>
                    <b>{r.name}</b>
                    <Stars />
                  </span>
                  <GoogleG className="g" />
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="blog" id="blog" aria-labelledby="blog-title">
        <div className="wrap">
          <div className="blog-head">
            <div>
              <h2 id="blog-title" className="h2">טיפים ועצות אינסטלציה</h2>
              <p>מאמרים שימושיים לשמירה על מערכת האינסטלציה בבית.</p>
            </div>
            <a className="all-link" href="/blog">
              לכל המאמרים
              <ChevronLeft />
            </a>
          </div>
          <div className="posts">
            {posts.map((p, i) => (
              <a key={p.slug} className={`post rv${i === 0 ? " big" : ""}`} href={`/blog/${p.slug}`}>
                {p.image && (
                  <div className="ph">
                    <img src={p.image} alt={p.title} loading="lazy" />
                  </div>
                )}
                <div className="tx">
                  <span className={`chip${i === 0 ? "" : " c2"}`}>{p.category}</span>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <div className="meta">
                    <span>{p.date}</span>
                    <span>·</span>
                    <span>{p.readTime} דק׳</span>
                    <b>קראו עוד</b>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="cta" aria-labelledby="cta-title">
        <div className="bg" aria-hidden="true" />
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <span className="eyebrow">
            <i aria-hidden="true" />
            שירות אישי, עבודה מדויקת ופתרונות שמחזיקים לאורך זמן
          </span>
          <h2 id="cta-title">
            רוצים פתרון מדויק, <span>נקי ומסודר באמת?</span>
          </h2>
          <p className="lede">
            דברו איתנו לייעוץ ראשוני, אבחון מסודר והצעת מחיר ברורה לעבודת אינסטלציה שמבוססת על ניסיון, טכנולוגיות מתקדמות ושימוש במותגים המובילים בשוק.
          </p>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title} className="rv">
                <b>
                  <small>{pad(i + 1)}</small>
                  {s.title}
                </b>
                <span>{s.text}</span>
              </li>
            ))}
          </ol>
          <CallButtons />
        </div>
      </section>
    </div>
  );
};

export default HomeWater;
