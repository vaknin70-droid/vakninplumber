import { useState, useEffect } from "react";
import { Phone, Menu, X } from "lucide-react";
import { useRipple } from "@/hooks/useRipple";

const logo = "/logo-kv.png";

const navLinks = [
  { label: "ראשי", href: "/", isRoute: true },
  { label: "אודות", href: "/about", isRoute: true },
  { label: "שירותים", href: "/services", isRoute: true },
  { label: "אזורי שירות", href: "/cities", isRoute: true },
  { label: "כלים", href: "/tools-hub", isRoute: true },
  { label: "מרכז ידע", href: "/knowledge", isRoute: true },
  { label: "בלוג", href: "/blog", isRoute: true },
  { label: "צור קשר", href: "/contact", isRoute: true },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [path, setPath] = useState("");
  useRipple();

  useEffect(() => {
    setPath(window.location.pathname);
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <nav
      aria-label="ניווט ראשי"
      className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? "bg-white/95 shadow-[0_1px_0_rgba(11,31,58,.1),0_10px_30px_-20px_rgba(11,31,58,.4)]" : "bg-paper"
      }`}
      style={{ backdropFilter: scrolled ? "saturate(160%) blur(10px)" : undefined }}
    >
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center gap-6 px-4 md:px-6">
        <a href="/" className="flex shrink-0 items-center gap-2.5 no-underline" aria-label="ואקנין אינסטלציה — דף הבית">
          <img src={logo} alt="" width={120} height={80} className="h-10 w-auto" />
          <span className="font-heading text-[1.3rem] font-black leading-none tracking-tight text-ink whitespace-nowrap">
            ואקנין אינסטלציה
          </span>
        </a>

        <ul className="hidden lg:flex flex-1 items-center justify-center gap-1">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`relative block rounded-md px-3 py-2 text-[15.5px] font-semibold no-underline transition-colors duration-200 ${
                  isActive(link.href) ? "text-ink" : "text-steel hover:text-ink"
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-3 -bottom-0.5 h-[2px] origin-right bg-copper transition-transform duration-300 ${
                    isActive(link.href) ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="mr-auto flex items-center gap-2 lg:mr-0">
          <a
            href="tel:+972528126653"
            className="hidden xl:block no-underline text-ink pl-2"
            aria-label="התקשרו 052-8126653"
          >
            <span dir="ltr" className="font-heading text-[1.15rem] font-black tabular-nums">052-8126653</span>
          </a>
          <a href="tel:+972528126653" className="btn btn-call hidden sm:inline-flex !min-h-[44px] !px-5 !text-[15.5px]">
            <Phone className="h-4 w-4" aria-hidden="true" />
            התקשרו עכשיו
          </a>
          <a
            href="tel:+972528126653"
            aria-label="התקשרו עכשיו"
            className="sm:hidden grid h-11 w-11 place-items-center rounded-md bg-copper text-white"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
          <button
            className="lg:hidden grid h-11 w-11 place-items-center rounded-md border border-[rgba(11,31,58,.18)] text-ink"
            onClick={() => setOpen(!open)}
            aria-label={open ? "סגירת תפריט" : "תפריט"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu — full-height sheet */}
      <div
        id="mobile-menu"
        className={`lg:hidden fixed inset-x-0 top-[68px] bottom-0 overflow-y-auto bg-white transition-[opacity,visibility] duration-200 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="flex flex-col px-5 pt-2">
          {navLinks.map((link, idx) => (
            <li key={link.label} className="border-b border-[rgba(11,31,58,.1)]">
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className="flex items-center justify-between py-4 font-heading text-[1.35rem] font-bold text-ink no-underline"
              >
                {link.label}
                <span className="font-body text-[13px] font-bold tabular-nums tracking-[.14em] text-copper-deep" aria-hidden="true">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="px-5 py-6">
          <a href="tel:+972528126653" className="btn btn-call btn-lg w-full" onClick={() => setOpen(false)}>
            <Phone className="h-5 w-5" aria-hidden="true" />
            התקשרו עכשיו
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
