import { useEffect, useRef } from "react";

/**
 * Pipe cross-section that tells "fault → diagnosis → fix" as the visitor scrolls.
 * Stages (0–3) match the equipment list: camera → smart cable → drain equipment → PPR.
 * Desktop: scroll-scrubbed while sticky. Small screens: plays once on entering view.
 * Reduced motion: final (fixed) state, no movement.
 */
type Props = { onStage?: (stage: number) => void; scrubTarget?: React.RefObject<HTMLElement> };

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

const PipeStory = ({ onStage, scrubTarget }: Props) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const stageRef = useRef(-1);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scrub = window.matchMedia("(min-width: 1024px) and (min-height: 760px)").matches && !!scrubTarget?.current;

    const apply = (p: number) => {
      const cam = seg(p, 0.08, 0.34);            // camera travels in
      const cut = seg(p, 0.38, 0.62);            // smart cable clears the clog
      const flow = seg(p, 0.6, 0.78);            // water runs again
      const ppr = seg(p, 0.8, 0.95);             // damaged segment replaced
      const camOut = seg(p, 0.62, 0.74);
      svg.style.setProperty("--cam", String(cam - camOut));
      svg.style.setProperty("--cut", String(cut));
      svg.style.setProperty("--flow", String(flow));
      svg.style.setProperty("--ppr", String(ppr));
      svg.style.setProperty("--spin", cut > 0 && cut < 1 ? "1" : "0");
      const stage = p < 0.36 ? 0 : p < 0.62 ? 1 : p < 0.8 ? 2 : 3;
      if (stage !== stageRef.current) {
        stageRef.current = stage;
        svg.dataset.stage = String(stage);
        onStage?.(stage);
      }
    };

    if (reduce) { apply(1); return; }

    if (scrub) {
      const host = scrubTarget!.current!;
      let raf = 0;
      const update = () => {
        raf = 0;
        const r = host.getBoundingClientRect();
        const total = r.height - window.innerHeight;
        apply(clamp(-r.top / Math.max(total, 1)));
      };
      const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
    }

    // time-based playback when it enters view
    apply(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = clamp((t - t0) / 7000);
        apply(p);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(svg);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [onStage, scrubTarget]);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 600 340"
      className="pipe-story h-auto w-full"
      aria-hidden="true"
      focusable="false"
      data-stage="0"
      style={{ ["--cam" as string]: 0, ["--cut" as string]: 0, ["--flow" as string]: 0, ["--ppr" as string]: 0 }}
    >
      <defs>
        <pattern id="ps-soil" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0v10" stroke="#0B1F3A" strokeOpacity=".12" strokeWidth="1.5" />
        </pattern>
        <linearGradient id="ps-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7DD3FC" />
          <stop offset="1" stopColor="#0E7490" />
        </linearGradient>
        <clipPath id="ps-bore"><rect x="20" y="142" width="560" height="76" /></clipPath>
      </defs>

      {/* ground + cleanout riser */}
      <rect x="0" y="40" width="600" height="300" fill="url(#ps-soil)" />
      <path d="M0 40h600" stroke="#0B1F3A" strokeOpacity=".5" strokeWidth="1.5" />
      <rect x="512" y="40" width="44" height="104" fill="#F5F1EA" />
      <path d="M512 40v104M556 40v102" stroke="#0B1F3A" strokeWidth="3" />

      {/* pipe bore */}
      <rect x="20" y="142" width="560" height="76" fill="#F5F1EA" />
      <g clipPath="url(#ps-bore)">
        {/* standing water behind the clog (right side) */}
        <rect className="ps-standing" x="270" y="176" width="320" height="42" fill="url(#ps-water)" opacity=".9" />
        {/* flowing water once cleared */}
        <g className="ps-flow">
          <rect x="20" y="196" width="560" height="22" fill="url(#ps-water)" />
          <path className="ps-flow-dash" d="M580 204H20" stroke="#fff" strokeOpacity=".75" strokeWidth="2.5" strokeDasharray="14 18" />
        </g>
        {/* clog */}
        <g className="ps-clog">
          <path d="M232 218c-6-22 4-40 14-58 6-12 22-20 32-12 12 9 6 26 14 38 6 10 4 24-2 32z" fill="#7A5A3E" />
          <circle cx="252" cy="178" r="5" fill="#9C7A57" />
          <circle cx="270" cy="198" r="4" fill="#5E4530" />
          <circle cx="262" cy="160" r="3" fill="#9C7A57" />
        </g>
      </g>

      {/* damaged segment → PPR replacement */}
      <g>
        <path d="M110 142l10 10-6 8 8 6M150 218l-6-10 7-6-5-8" stroke="#B4532A" strokeWidth="2" fill="none" className="ps-crack" />
        <g className="ps-ppr">
          <rect x="84" y="136" width="110" height="88" rx="4" fill="none" stroke="#2F9E5B" strokeWidth="8" />
          <rect x="78" y="132" width="14" height="96" rx="3" fill="#2F9E5B" />
          <rect x="186" y="132" width="14" height="96" rx="3" fill="#2F9E5B" />
        </g>
      </g>

      {/* pipe walls */}
      <path d="M20 142h492M556 142h24M20 218h560" stroke="#0B1F3A" strokeWidth="5" />
      <path d="M20 132h492M556 132h24M20 228h560" stroke="#0B1F3A" strokeOpacity=".35" strokeWidth="1.5" />

      {/* camera on its push-cable */}
      <path d="M534 40V152q0 12-12 12h-2" stroke="#0B1F3A" strokeWidth="2.5" fill="none" />
      <rect className="ps-cable" x="338" y="163" width="184" height="2.5" fill="#0B1F3A" />
      <g className="ps-camera">
        <g className="ps-head">
          <rect x="300" y="156" width="40" height="18" rx="9" fill="#0B1F3A" />
          <circle cx="306" cy="165" r="5" fill="#7DD3FC" />
          <path className="ps-cone" d="M300 165l-70-26v52z" fill="#7DD3FC" opacity=".28" />
          {/* smart-cable whip around the head while cutting */}
          <g className="ps-whip">
            <path d="M294 165l-14-14M294 165l-14 14M294 165h-20" stroke="#B4532A" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
      </g>

      {/* dimension annotation */}
      <g stroke="#0B1F3A" strokeOpacity=".45" strokeWidth="1" fill="none">
        <path d="M20 270h560M20 262v16M580 262v16" />
        <path d="M20 270l8-4v8zM580 270l-8-4v8z" fill="#0B1F3A" fillOpacity=".45" />
      </g>
    </svg>
  );
};

export default PipeStory;
