import huliotLogo from "@/assets/brands/huliot.svg";
import plassonLogo from "@/assets/brands/plasson.png";
import spLogo from "@/assets/brands/sp.svg";
import geberitLogo from "@/assets/brands/geberit.png";
import groheLogo from "@/assets/brands/grohe.png";
import hansgroheLogo from "@/assets/brands/hansgrohe.svg";
import ridgidLogo from "@/assets/brands/ridgid.png";
import rothenbergerLogo from "@/assets/brands/rotenberger.png";
import SectionHead from "@/components/brand/SectionHead";

const brands = [
  { name: "Geberit", logo: geberitLogo },
  { name: "SP", logo: spLogo },
  { name: "PLASSON", logo: plassonLogo },
  { name: "Huliot Group", logo: huliotLogo },
  { name: "RIDGID", logo: ridgidLogo },
  { name: "Rothenberger", logo: rothenbergerLogo },
  { name: "Hansgrohe", logo: hansgroheLogo },
  { name: "Grohe", logo: groheLogo },
] as const;

/** Materials as a specification sheet: logos in a ruled table, monochrome until hovered. */
const LeadingBrandsSection = () => {
  return (
    <section className="relative bg-paper py-[clamp(4rem,9vw,8rem)]" id="brands">
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 md:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHead
            index="03"
            title={
              <>
                איכות מתחילה בבחירת
                <span className="block">החומרים והציוד</span>
              </>
            }
            lead={
              <p>
                אנחנו בוחרים רק את המותגים שעוברים את מבחן השטח שלנו,
                <br className="hidden md:block" />
                כדי להבטיח לכם שקט נפשי לשנים קדימה.
              </p>
            }
          />
        </div>

        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-[rgba(11,31,58,.14)] bg-[rgba(11,31,58,.14)] sm:grid-cols-4 lg:col-span-7">
          {brands.map((brand) => (
            <li key={brand.name} className="brand-cell group grid h-28 place-items-center bg-white p-5 md:h-32">
              <img
                src={brand.logo.src || brand.logo}
                alt={brand.name}
                loading="lazy"
                className={`max-h-14 max-w-[150px] object-contain grayscale contrast-125 transition duration-300 group-hover:grayscale-0 ${brand.name === "Geberit" || brand.name === "Rothenberger" ? "scale-[2.2]" : ""}`}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default LeadingBrandsSection;
