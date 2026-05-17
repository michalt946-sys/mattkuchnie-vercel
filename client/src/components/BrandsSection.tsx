/**
 * BrandsSection — Sekcja logotypów partnerów premium
 * Design: Złoty Atelier — ciemne tło, złote akcenty, elegancki marquee
 * Layout: nagłówek + dwa rzędy marquee (przeciwne kierunki)
 * Marki: Blum, Hettich, Häfele, Egger, Nolte, Grass, Legrabox, Sensys
 * Animacje: nieskończony marquee CSS, hover pause, fade-in przy wejściu
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

interface Brand {
  name: string;
  tagline: string;
  logo: React.ReactNode;
}

// SVG logotypy jako komponenty — eleganckie, monochromatyczne
const BlumLogo = () => (
  <svg viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
    <text x="0" y="30" fontFamily="'Montserrat', sans-serif" fontWeight="700" fontSize="28" fill="currentColor" letterSpacing="2">
      BLUM
    </text>
  </svg>
);

const HettichLogo = () => (
  <svg viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
    <text x="0" y="30" fontFamily="'Montserrat', sans-serif" fontWeight="700" fontSize="26" fill="currentColor" letterSpacing="1">
      HETTICH
    </text>
  </svg>
);

const HafeleLogo = () => (
  <svg viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
    <text x="0" y="30" fontFamily="'Montserrat', sans-serif" fontWeight="700" fontSize="26" fill="currentColor" letterSpacing="1">
      HÄFELE
    </text>
  </svg>
);

const EggerLogo = () => (
  <svg viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
    <text x="0" y="30" fontFamily="'Montserrat', sans-serif" fontWeight="700" fontSize="28" fill="currentColor" letterSpacing="2">
      EGGER
    </text>
  </svg>
);

const NolteLogo = () => (
  <svg viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
    <text x="0" y="30" fontFamily="'Montserrat', sans-serif" fontWeight="700" fontSize="28" fill="currentColor" letterSpacing="2">
      NOLTE
    </text>
  </svg>
);

const GrassLogo = () => (
  <svg viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
    <text x="0" y="30" fontFamily="'Montserrat', sans-serif" fontWeight="700" fontSize="28" fill="currentColor" letterSpacing="2">
      GRASS
    </text>
  </svg>
);

const SiemensLogo = () => (
  <svg viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
    <text x="0" y="30" fontFamily="'Montserrat', sans-serif" fontWeight="700" fontSize="26" fill="currentColor" letterSpacing="1">
      SIEMENS
    </text>
  </svg>
);

const BoschLogo = () => (
  <svg viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
    <text x="0" y="30" fontFamily="'Montserrat', sans-serif" fontWeight="700" fontSize="28" fill="currentColor" letterSpacing="2">
      BOSCH
    </text>
  </svg>
);

const MieleLogo = () => (
  <svg viewBox="0 0 110 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
    <text x="0" y="30" fontFamily="'Montserrat', sans-serif" fontWeight="700" fontSize="28" fill="currentColor" letterSpacing="2">
      MIELE
    </text>
  </svg>
);

const AEGLogo = () => (
  <svg viewBox="0 0 80 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
    <text x="0" y="30" fontFamily="'Montserrat', sans-serif" fontWeight="700" fontSize="28" fill="currentColor" letterSpacing="3">
      AEG
    </text>
  </svg>
);

const BRANDS_ROW1: Brand[] = [
  { name: "Blum", tagline: "Okucia meblowe", logo: <BlumLogo /> },
  { name: "Hettich", tagline: "Systemy prowadnic", logo: <HettichLogo /> },
  { name: "Häfele", tagline: "Okucia i technika", logo: <HafeleLogo /> },
  { name: "Egger", tagline: "Płyty i laminaty", logo: <EggerLogo /> },
  { name: "Nolte", tagline: "Meble kuchenne", logo: <NolteLogo /> },
];

const BRANDS_ROW2: Brand[] = [
  { name: "Grass", tagline: "Systemy szuflad", logo: <GrassLogo /> },
  { name: "Siemens", tagline: "Sprzęt AGD", logo: <SiemensLogo /> },
  { name: "Bosch", tagline: "Sprzęt AGD", logo: <BoschLogo /> },
  { name: "Miele", tagline: "Premium AGD", logo: <MieleLogo /> },
  { name: "AEG", tagline: "Sprzęt AGD", logo: <AEGLogo /> },
];

function BrandCard({ brand }: { brand: Brand }) {
  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.2rem 2.5rem",
        margin: "0 1rem",
        border: "1px solid rgba(201,169,110,0.1)",
        background: "rgba(201,169,110,0.02)",
        minWidth: "160px",
        gap: "0.4rem",
        transition: "all 0.3s ease",
        flexShrink: 0,
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = "rgba(201,169,110,0.35)";
        el.style.background = "rgba(201,169,110,0.06)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = "rgba(201,169,110,0.1)";
        el.style.background = "rgba(201,169,110,0.02)";
      }}
    >
      {/* Logo */}
      <div
        style={{
          height: "28px",
          color: "rgba(245,240,232,0.72)",
          display: "flex",
          alignItems: "center",
          transition: "color 0.3s ease",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.color = "rgba(201,169,110,0.7)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLDivElement).style.color = "rgba(245,240,232,0.72)";
        }}
      >
        {brand.logo}
      </div>
      {/* Tagline */}
      <span
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: "0.5rem",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "rgba(201,169,110,0.3)",
        }}
      >
        {brand.tagline}
      </span>
    </div>
  );
}

function MarqueeRow({
  brands,
  direction = "left",
  speed = 40,
}: {
  brands: Brand[];
  direction?: "left" | "right";
  speed?: number;
}) {
  // Duplicate for seamless loop
  const doubled = [...brands, ...brands, ...brands];

  return (
    <div
      style={{
        overflow: "hidden",
        width: "100%",
        position: "relative",
      }}
    >
      {/* Fade edges */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "120px",
          background: "linear-gradient(90deg, #080808, transparent)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          width: "120px",
          background: "linear-gradient(-90deg, #080808, transparent)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          display: "flex",
          width: "max-content",
          animation: `marquee-${direction} ${speed}s linear infinite`,
        }}
      >
        {doubled.map((brand, i) => (
          <BrandCard key={`${brand.name}-${i}`} brand={brand} />
        ))}
      </div>
    </div>
  );
}

export default function BrandsSection() {
  const { t } = useLanguage();
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section
      style={{
        background: "#0A0A0A",
        padding: "clamp(4rem, 8vw, 8rem) 0",
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid rgba(201,169,110,0.06)",
        borderBottom: "1px solid rgba(201,169,110,0.06)",
      }}
    >
      {/* CSS animations for marquee */}
      <style>{`
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-33.333%); }
          100% { transform: translateX(0); }
        }
      `}</style>

      {/* Background texture */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(201,169,110,0.025) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ textAlign: "center", marginBottom: "3.5rem" }}
        >
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "0.65rem",
              letterSpacing: "0.3em",
              color: "#C9A96E",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            {t.brands.tag.toUpperCase()}
          </p>

          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2rem, 3.5vw, 3rem)",
              fontWeight: 600,
              color: "#F5F0E8",
              lineHeight: 1.15,
              marginBottom: "1rem",
            }}
          >
            {t.brands.title}{" "}
            <em
              style={{
                fontStyle: "italic",
                background: "linear-gradient(135deg, #C9A96E 0%, #E8D5A3 50%, #C9A96E 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {t.brands.titleAccent}
            </em>
          </h2>

          {/* Gold divider */}
          <div
            style={{
              width: "3rem",
              height: "1px",
              background: "linear-gradient(90deg, transparent, #C9A96E, transparent)",
              margin: "0 auto 1.2rem",
            }}
          />

          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "1rem",
              lineHeight: 1.8,
              color: "rgba(245,240,232,0.75)",
              maxWidth: "520px",
              margin: "0 auto",
            }}
          >
            {t.brands.subtitle}
          </p>
        </motion.div>
      </div>

      {/* Marquee rows */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isHeaderInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
      >
        <MarqueeRow brands={BRANDS_ROW1} direction="left" speed={45} />
        <MarqueeRow brands={BRANDS_ROW2} direction="right" speed={38} />
      </motion.div>

      {/* Bottom trust badges */}
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "clamp(1.5rem, 4vw, 4rem)",
            marginTop: "3.5rem",
            flexWrap: "wrap",
          }}
        >
          {t.brands.badges.map((label) => (
            <div
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
              }}
            >
              <span
                style={{
                  color: "#C9A96E",
                  fontSize: "0.7rem",
                  opacity: 0.7,
                }}
              >
                {"◈"}
              </span>
              <span
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "0.6rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "rgba(245,240,232,0.72)",
                }}
              >
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
