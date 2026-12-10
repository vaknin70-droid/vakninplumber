import { useState, useEffect } from "react";
import { Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
const Link = ({ to, href, children, ...props }: any) => <a href={to || href} {...props}>{children}</a>;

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

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className="sticky top-0 z-50 border-b border-white/10 transition-all duration-500"
      style={{
        background: scrolled
          ? "rgba(15, 39, 87, 0.97)"
          : "rgba(15, 39, 87, 0.85)",
        backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "blur(8px)",
        WebkitBackdropFilter: scrolled ? "blur(20px) saturate(180%)" : "blur(8px)",
        boxShadow: scrolled
          ? "0 4px 30px rgba(0,0,0,0.25), 0 1px 0 rgba(255,255,255,0.05) inset"
          : "none",
        height: scrolled ? "60px" : "68px",
      }}
    >
      <div className="container flex items-center h-full transition-all duration-500">
        <Link to="/" className="flex items-center gap-2 ml-10">
          <img
            src={logo}
            alt=""
            className="h-10 w-auto invert brightness-0 transition-transform duration-300 hover:scale-105"
          />
          <span className="font-heading text-xl font-bold text-white whitespace-nowrap tracking-tight">
            ואקנין אינסטלציה
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-5 flex-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative text-[15px] font-medium text-white/80 hover:text-white transition-colors duration-200 group"
            >
              {link.label}
              {/* animated underline */}
              <span className="absolute bottom-[-2px] right-0 h-[2px] w-0 bg-[#ee4b2b] rounded-full transition-all duration-300 group-hover:w-full" />
            </a>
          ))}

          <div className="flex-1" />

          <a
            href="tel:+972528126653"
            className="relative flex items-center gap-2 h-10 px-5 bg-[#ee4b2b] hover:bg-[#d43d20] rounded-xl text-[15px] font-bold text-white no-underline whitespace-nowrap transition-all duration-300 hover:shadow-[0_8px_24px_rgba(238,75,43,0.4)] hover:-translate-y-0.5 active:translate-y-0"
          >
            <Phone className="w-4 h-4" />
            התקשרו עכשיו
          </a>
        </div>

        <button
          className="md:hidden p-2 text-white mr-auto transition-transform duration-200 hover:scale-110 active:scale-95"
          onClick={() => setOpen(!open)}
          aria-label="תפריט"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ease-in-out border-t border-white/10`}
        style={{
          maxHeight: open ? "500px" : "0",
          opacity: open ? 1 : 0,
          background: "rgba(15, 39, 87, 0.98)",
          backdropFilter: "blur(20px)",
        }}
      >
        <div className="px-4 py-3 flex flex-col gap-1">
          {navLinks.map((link, idx) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block px-4 py-3 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-all duration-200 text-[16px] font-medium"
              style={{ animationDelay: `${idx * 40}ms` }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:+972528126653"
            className="mt-2 flex items-center justify-center gap-2 h-12 bg-[#ee4b2b] rounded-xl text-[16px] font-bold text-white no-underline"
            onClick={() => setOpen(false)}
          >
            <Phone className="w-4 h-4" />
            התקשרו עכשיו
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
