import { useEffect, useRef, useState } from "react";

/**
 * A single copper-flanged pipe that runs the full height of the home page.
 * Water fills it as the visitor scrolls; a flange sits at every section head
 * marked with [data-fitting]. Purely decorative → aria-hidden, desktop only.
 */
const PipeRail = () => {
  const railRef = useRef<HTMLDivElement>(null);
  const waterRef = useRef<HTMLDivElement>(null);
  const [fittings, setFittings] = useState<number[]>([]);

  useEffect(() => {
    const rail = railRef.current;
    const water = waterRef.current;
    if (!rail || !water) return;
    const host = rail.parentElement as HTMLElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const measure = () => {
      const hostTop = host.getBoundingClientRect().top + window.scrollY;
      const ys = Array.from(host.querySelectorAll<HTMLElement>("[data-fitting]")).map(
        (el) => el.getBoundingClientRect().top + window.scrollY - hostTop + el.offsetHeight / 2
      );
      setFittings(ys);
    };

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = host.getBoundingClientRect();
      // water front follows a point 60% down the viewport
      const front = window.innerHeight * 0.6 - r.top;
      const p = Math.min(1, Math.max(0, front / r.height));
      water.style.transform = `scaleY(${reduce ? 1 : p})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    measure();
    update();
    const ro = new ResizeObserver(() => { measure(); update(); });
    ro.observe(host);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { ro.disconnect(); window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div
      ref={railRef}
      aria-hidden="true"
      className="pipe-rail hidden xl:block"
      style={{ insetInlineStart: "max(18px, calc((100vw - 1280px) / 2 - 44px))" }}
    >
      <div className="pipe-rail__tube" />
      <div ref={waterRef} className="pipe-rail__water" style={{ height: "100%", transform: "scaleY(0)" }} />
      {fittings.map((y, i) => (
        <span key={i} className="pipe-rail__flange" style={{ top: y - 5 }} />
      ))}
    </div>
  );
};

export default PipeRail;
