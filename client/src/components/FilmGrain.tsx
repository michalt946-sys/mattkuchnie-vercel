/**
 * FilmGrain — Animowany efekt ziarna filmowego
 * Design: Złoty Atelier — subtelny szum organiczny na ciemnych sekcjach
 * Technika: SVG feTurbulence + feColorMatrix + CSS animation
 * Intensywność: bardzo subtelna (opacity 0.035) — widoczna ale nie nachalna
 * Animacja: losowe przesunięcie seed co 100ms dla efektu "żywego" ziarna
 */

import { useEffect, useRef } from "react";

export default function FilmGrain() {
  const filterRef = useRef<SVGFETurbulenceElement>(null);
  const rafRef = useRef<number>(0);
  const frameRef = useRef(0);

  useEffect(() => {
    const filter = filterRef.current;
    if (!filter) return;

    // Animate grain by shifting seed every ~3 frames (~50ms at 60fps)
    const animate = () => {
      frameRef.current++;
      if (frameRef.current % 3 === 0) {
        const seed = Math.random() * 100;
        filter.setAttribute("seed", String(seed));
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <>
      {/* Hidden SVG filter definition */}
      <svg
        aria-hidden
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 0,
          height: 0,
          pointerEvents: "none",
          zIndex: -1,
        }}
      >
        <defs>
          <filter id="film-grain" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence
              ref={filterRef}
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              seed="2"
              stitchTiles="stitch"
              result="noise"
            />
            <feColorMatrix
              type="saturate"
              values="0"
              in="noise"
              result="grayNoise"
            />
            <feBlend
              in="SourceGraphic"
              in2="grayNoise"
              mode="overlay"
              result="blended"
            />
            <feComposite in="blended" in2="SourceGraphic" operator="in" />
          </filter>
        </defs>
      </svg>

      {/* Grain overlay — fixed, covers entire viewport */}
      <div
        aria-hidden
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9990,
          pointerEvents: "none",
          opacity: 0.038,
          mixBlendMode: "overlay",
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
          animation: "grain-shift 0.12s steps(1) infinite",
        }}
      />

      {/* CSS keyframes for grain animation */}
      <style>{`
        @keyframes grain-shift {
          0%   { background-position: 0px 0px; }
          10%  { background-position: -5% -10%; }
          20%  { background-position: -15% 5%; }
          30%  { background-position: 7% -25%; }
          40%  { background-position: -5% 25%; }
          50%  { background-position: -15% 10%; }
          60%  { background-position: 15% 0%; }
          70%  { background-position: 0% 15%; }
          80%  { background-position: 3% 35%; }
          90%  { background-position: -10% 10%; }
          100% { background-position: 0px 0px; }
        }
      `}</style>
    </>
  );
}
