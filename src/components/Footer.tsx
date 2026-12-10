import { Phone } from "lucide-react";
import { cityPages } from "@/data/cities";
import { servicePages } from "@/data/services";
import logo from "@/assets/logo-kv.png";

const Link = ({ to, href, children, ...props }: any) => <a href={to || href} {...props}>{children}</a>;

const linkCls = "block py-1 text-[#A9B7C9] no-underline transition-colors hover:text-copper-light";
const accentCls = "block py-1 font-bold text-copper-light no-underline hover:text-white";
const headCls = "mb-4 font-heading text-[16px] font-bold text-white";

const Footer = () => {
  return (
    <footer className="on-dark bg-[#071528] pb-28 text-[15.5px] text-[#A9B7C9] md:pb-10">
      <div className="mx-auto max-w-[1320px] px-5 pt-20 md:px-7">
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
          <div>
            <h3 className="flex items-center gap-2.5 font-heading text-[21px] font-black text-white">
              <img src={logo.src || logo} alt="" className="h-[34px] w-auto brightness-0 invert" />
              ואקנין אינסטלציה
            </h3>
            <p className="mt-3.5 leading-relaxed">
              שירותי אינסטלציה מקצועיים עם עבודה נקייה, ציוד מתקדם וחומרים מהמותגים המובילים בשוק.
            </p>
          </div>

          <div>
            <h4 className={headCls}>שירותים</h4>
            <nav>
              {servicePages.slice(0, 6).map((s: any) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className={linkCls}>
                  {s.name}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className={headCls}>אזורי שירות</h4>
            <nav>
              {cityPages.slice(0, 6).map((c: any) => (
                <Link key={c.slug} href={`/city/${c.slug}`} className={linkCls}>
                  {`אינסטלטור ב${c.name}`}
                </Link>
              ))}
              <Link to="/cities" className={accentCls}>
                לכל אזורי השירות...
              </Link>
            </nav>
          </div>

          <div>
            <h4 className={headCls}>קישורים</h4>
            <nav>
              <Link to="/services" className={linkCls}>כל השירותים</Link>
              <a href="/#reviews" className={linkCls}>המלצות</a>
              <Link to="/contact" className={linkCls}>צור קשר</Link>
              <Link to="/knowledge" className={linkCls}>מרכז הידע</Link>
              <Link to="/tools-hub" className={accentCls}>
                מרכז הכלים
              </Link>
            </nav>
          </div>

          <div>
            <h4 className={headCls}>דברו איתנו</h4>
            <a
              href="tel:+972528126653"
              className="inline-flex items-center gap-2.5 font-heading text-[28px] font-black leading-none text-white no-underline transition-colors hover:text-copper-light"
            >
              <Phone className="h-[22px] w-[22px] text-copper-light" aria-hidden="true" />
              <span dir="ltr">052-8126653</span>
            </a>
            <p className="mt-3 leading-relaxed">ייעוץ, הצעת מחיר ותיאום עבודה מקצועית באזור תל אביב והמרכז.</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-center justify-between gap-3 border-t border-white/10 pt-6 text-[14px] md:flex-row">
          <div className="flex items-center gap-2.5">
            <Link to="/privacy" className="text-[#A9B7C9] no-underline hover:text-copper-light">מדיניות פרטיות</Link>
            <span aria-hidden="true">|</span>
            <Link to="/accessibility" className="text-[#A9B7C9] no-underline hover:text-copper-light">הצהרת נגישות</Link>
          </div>
          <p>© {new Date().getFullYear()} ואקנין אינסטלציה. כל הזכויות שמורות.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
