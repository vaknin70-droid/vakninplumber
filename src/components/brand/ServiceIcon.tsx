/**
 * Authored line-icon set for Vaknin Plumbing services.
 * 48×48 grid, 1.75 stroke, round caps. Copper = the "part" being worked on,
 * water = water. Colours come from currentColor + CSS vars so icons work on light and dark.
 */
type Props = { slug: string; className?: string };

const C = "var(--color-copper)";
const W = "var(--color-water)";

const paths: Record<string, JSX.Element> = {
  // sink with an auger spiralling down the drain
  "drain-cleaning": (
    <>
      <path d="M6 18h36v4a14 14 0 0 1-14 14h-8A14 14 0 0 1 6 22z" />
      <path d="M24 36v6" />
      <path d="M30 12V8h-8" />
      <path d="M20 26c4-2 8 2 4 4s-8 2-4 4" stroke={C} />
      <circle cx="24" cy="23" r="1.6" fill="currentColor" stroke="none" />
    </>
  ),
  // camera head on a cable, viewing cone
  "sewer-camera-inspection": (
    <>
      <path d="M4 34c6 0 8-6 14-6" />
      <rect x="18" y="22" width="12" height="12" rx="3" />
      <circle cx="24" cy="28" r="3" stroke={C} />
      <path d="M30 24l12-6v20l-12-6" stroke={W} strokeDasharray="2 3" />
    </>
  ),
  // pipe with a repair clamp
  "pipe-repair": (
    <>
      <path d="M4 18h40M4 30h40" />
      <rect x="18" y="14" width="12" height="20" rx="2" stroke={C} />
      <path d="M22 14v20M26 14v20" stroke={C} />
      <path d="M10 34c0 2 1 4 2 4s2-2 2-4" stroke={W} />
    </>
  ),
  // tank + sun
  "water-heater-service": (
    <>
      <rect x="14" y="16" width="20" height="26" rx="10" />
      <path d="M18 42v3M30 42v3" />
      <path d="M24 26v8" stroke={C} />
      <path d="M21 31l3 3 3-3" stroke={C} />
      <circle cx="38" cy="9" r="3.5" stroke={C} />
      <path d="M38 1.5v1.5M45.5 9H44M43.3 3.7l-1 1" stroke={C} />
    </>
  ),
  // toilet profile
  "toilet-repair": (
    <>
      <rect x="10" y="6" width="12" height="16" rx="2" />
      <path d="M8 22h30a12 12 0 0 1-12 12H20A12 12 0 0 1 8 22z" />
      <path d="M18 34l-2 8h14l-2-8" />
      <path d="M14 11h4" stroke={C} />
    </>
  ),
  // faucet with drop
  "faucet-installation": (
    <>
      <path d="M8 22h10V16h14a8 8 0 0 1 8 8v4" />
      <path d="M18 22v6H8" />
      <path d="M22 16v-6M16 10h12" stroke={C} />
      <path d="M40 34c0 2.5-1.5 4-3 4s-3-1.5-3-4 3-6 3-6 3 3.5 3 6z" stroke={W} />
    </>
  ),
  // shower head + bath line
  "bathroom-plumbing-service": (
    <>
      <path d="M10 44V10a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v4" />
      <path d="M16 14h16l-2 6H18z" stroke={C} />
      <path d="M20 26v3M24 26v5M28 26v3" stroke={W} />
      <path d="M6 44h36" />
    </>
  ),
  // kitchen sink + mixer
  "kitchen-plumbing-service": (
    <>
      <path d="M4 26h40" />
      <path d="M10 26v6a6 6 0 0 0 6 6h16a6 6 0 0 0 6-6v-6" />
      <path d="M30 26V12a4 4 0 0 0-8 0" stroke={C} />
      <path d="M22 16v2" stroke={W} />
      <path d="M24 38v6" />
    </>
  ),
  // Y-branch main sewer under ground line
  "sewer-repair": (
    <>
      <path d="M2 12h44" strokeDasharray="3 3" />
      <path d="M6 34h36M6 42h36" />
      <path d="M24 20l8 14M18 20l8 14" />
      <circle cx="21" cy="17" r="3" stroke={C} />
      <path d="M12 38h6" stroke={W} />
    </>
  ),
  // siren with 24/7 ring
  "emergency-plumbing-service": (
    <>
      <path d="M14 36V26a10 10 0 0 1 20 0v10" />
      <path d="M10 36h28v6H10z" />
      <path d="M24 22v8" stroke={C} />
      <path d="M6 18l4 2M42 18l-4 2M24 6v4" stroke={C} />
    </>
  ),
};

const ServiceIcon = ({ slug, className = "w-12 h-12" }: Props) => (
  <svg
    viewBox="0 0 48 48"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    {paths[slug] ?? paths["pipe-repair"]}
  </svg>
);

export default ServiceIcon;
