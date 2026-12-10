import { Phone } from "lucide-react";
import { cityPages } from "@/data/cities";
import { servicePages } from "@/data/services";
import logo from "@/assets/logo-kv.png";

const Link = ({ to, href, children, ...props }: any) => <a href={to || href} {...props}>{children}</a>;

const linkCls = "block py-1 text-white/70 no-underline transition-colors hover:text-white";

const Footer = () => {
  return (
    <footer className="on-dark relative bg-[#071528] pb-28 text-white/70 md:pb-10">
      {/* the main line exits the page: a copper-flanged pipe across the top edge */}
      <div aria-hidden="true" className="relative h-3 bg-gradient-to-b from-[#c9ced6] to-[#8f99a8]">
        <span className="absolute inset-y-0 left-[12%] w-3 bg-copper-deep" />
        <span className="absolute inset-y-0 left-[48%] w-3 bg-copper-deep" />
        <span className="absolute inset-y-0 right-[18%] w-3 bg-copper-deep" />
      </div>

      <div className="mx-auto max-w-[1280px] px-5 pt-14 md:px-6">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="grid h-14 w-16 place-items-center rounded-md bg-white p-1.5">
                <img src={logo.src || logo} alt="" className="h-full w-auto" />
              </span>
              <h3 className="font-heading text-2xl font-black text-white">ואקנין אינסטלציה</h3>
            </div>
            <p className="max-w-[40ch] text-[15px] leading-relaxed">
              שירותי אינסטלציה מקצועיים עם עבודה נקייה, ציוד מתקדם וחומרים מהמותגים המובילים בשוק.
            </p>
            <div>
              <h4 className="mb-2 font-heading text-[1rem] font-bold text-white">דברו איתנו</h4>
              <a
                href="tel:+972528126653"
                className="inline-flex items-center gap-3 font-heading text-[2rem] font-black leading-none text-copper-light no-underline transition-colors hover:text-white"
              >
                <Phone className="h-6 w-6" aria-hidden="true" />
                <span dir="ltr">052-8126653</span>
              </a>
              <p className="mt-3 max-w-[40ch] text-[14.5px]">ייעוץ, הצעת מחיר ותיאום עבודה מקצועית באזור תל אביב והמרכז.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h4 className="mb-3 font-heading text-[1rem] font-bold text-white">שירותים</h4>
              <nav className="text-[15px]">
                {servicePages.slice(0, 6).map((s: any) => (
                  <Link key={s.slug} href={`/services/${s.slug}`} className={linkCls}>
                    {s.name}
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <h4 className="mb-3 font-heading text-[1rem] font-bold text-white">אזורי שירות</h4>
              <nav className="text-[15px]">
                {cityPages.slice(0, 6).map((c: any) => (
                  <Link key={c.slug} href={`/city/${c.slug}`} className={linkCls}>
                    {`אינסטלטור ב${c.name}`}
                  </Link>
                ))}
                <Link to="/cities" className="mt-2 block font-bold text-copper-light no-underline hover:text-white">
                  לכל אזורי השירות...
                </Link>
              </nav>
            </div>

            <div>
              <h4 className="mb-3 font-heading text-[1rem] font-bold text-white">קישורים</h4>
              <nav className="text-[15px]">
                <Link to="/services" className={linkCls}>כל השירותים</Link>
                <a href="/#reviews" className={linkCls}>המלצות</a>
                <Link to="/contact" className={linkCls}>צור קשר</Link>
                <Link to="/knowledge" className={linkCls}>מרכז הידע</Link>
                <Link to="/tools-hub" className="block py-1 font-bold text-copper-light no-underline hover:text-white">
                  מרכז הכלים
                </Link>
              </nav>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-[13.5px] md:flex-row">
          <p>© {new Date().getFullYear()} ואקנין אינסטלציה. כל הזכויות שמורות.</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="text-white/70 no-underline hover:text-white">מדיניות פרטיות</Link>
            <span aria-hidden="true">|</span>
            <Link to="/accessibility" className="text-white/70 no-underline hover:text-white">הצהרת נגישות</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
