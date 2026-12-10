import { Fragment } from "react";
const Link = ({ to, href, children, ...props }: any) => <a href={to || href} {...props}>{children}</a>;
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

import { cn } from "@/lib/utils";
import { ChevronLeft } from "lucide-react";

interface Crumb {
  label: string;
  href?: string;
}

const BreadcrumbNav = ({ items, className, light }: { items: Crumb[], className?: string, light?: boolean }) => {
  // light = sits on a light background (ink text instead of white)
  const t = light
    ? { root: "mb-6 text-steel", item: "text-steel", sep: "text-steel-2", link: "text-steel hover:text-copper-deep transition-colors", page: "text-ink font-bold" }
    : { root: "mb-6 text-white/90", item: "text-white/90", sep: "text-white/60", link: "text-white/90 hover:text-white transition-colors", page: "text-white font-bold" };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: `https://www.vakninplumber.co.il${item.href}` } : {}),
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumb className={cn(t.root, className)}>
        <BreadcrumbList className={`justify-start ${t.item}`}>
          {items.map((item, i) => (
            <Fragment key={i}>
            {i > 0 && <BreadcrumbSeparator className={t.sep}><ChevronLeft /></BreadcrumbSeparator>}
            <BreadcrumbItem className={t.item}>
              {item.href ? (
                <BreadcrumbLink asChild className={t.link}>
                  <Link href={item.href}>{item.label}</Link>
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage className={t.page}>{item.label}</BreadcrumbPage>
              )}
            </BreadcrumbItem>
            </Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    </>
  );
};

export default BreadcrumbNav;
