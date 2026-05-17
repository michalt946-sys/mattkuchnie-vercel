/**
 * GallerySection — Luksusowa galeria realizacji z filtrami i lightboxem
 * Design: Złoty Atelier — ciemne tło, złote akcenty, Cormorant Garamond
 * Filtry: Wszystkie / Nowoczesne / Klasyczne / Industrialne / Skandynawskie
 * Lightbox: pełnoekranowy z nawigacją, info o projekcie, animacje
 */

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

interface GalleryItem {
  id: number;
  src: string;
  title: string;
  alt: string;
  location: string;
  year: string;
  category: "nowoczesne" | "klasyczne" | "industrialne" | "skandynawskie";
  size: "normal" | "wide" | "tall";
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/gallery-stodola-czarny-las_81e30c2c.webp",
    title: "Nowoczesna Stodoła — Czarny Las",
    alt: "Realizacja kuchni nowoczesnej na wymiar — Czarny Las, meble Nobilia Matt Kuchnie",
    location: "Czarny Las",
    year: "2024",
    category: "nowoczesne",
    size: "wide",
  },
  {
    id: 2,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/gallery-karolina-marek-wwa_6e756127.webp",
    title: "Mieszkanie Karoliny i Marka",
    alt: "Kuchnia klasyczna na wymiar Warszawa — realizacja Matt Kuchnie, meble Nobilia",
    location: "Warszawa",
    year: "2024",
    category: "klasyczne",
    size: "normal",
  },
  {
    id: 3,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/gallery-magdalena-wwa_cec7a50e.webp",
    title: "Projekt Pani Magdaleny",
    alt: "Kuchnia klasyczna na wymiar Warszawa — projekt i realizacja Matt Kuchnie",
    location: "Warszawa",
    year: "2024",
    category: "klasyczne",
    size: "wide",
  },
  {
    id: 4,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/gallery-tomek-agnieszka-gloskov_040a1851.webp",
    title: "Dom Tomka i Agnieszki",
    alt: "Kuchnia nowoczesna na wymiar Głosków — realizacja Matt Kuchnie, meble kuchenne Nobilia",
    location: "Głosków",
    year: "2024",
    category: "nowoczesne",
    size: "normal",
  },
  {
    id: 5,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/gallery-anastazja-goraszka_5863ed11.webp",
    title: "Segment Pani Anastazji",
    alt: "Realizacja kuchni na wymiar Góraszka — kuchnia nowoczesna Matt Kuchnie",
    location: "Góraszka",
    year: "2023",
    category: "nowoczesne",
    size: "normal",
  },
  {
    id: 6,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/gallery-martyna-wwa_344543ba.webp",
    title: "Segment Pani Martyny",
    alt: "Kuchnia industrialna na wymiar Warszawa — realizacja Matt Kuchnie, meble Nobilia",
    location: "Warszawa",
    year: "2024",
    category: "industrialne",
    size: "wide",
  },
  {
    id: 7,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/gallery-ola-marek-jablonna_720eaf63.webp",
    title: "Dom Oli i Marka",
    alt: "Kuchnia skandynawska na wymiar Jabłonna — projekt Matt Kuchnie, meble kuchenne",
    location: "Jabłonna",
    year: "2024",
    category: "skandynawskie",
    size: "normal",
  },
  {
    id: 8,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/gallery-krzysztof-wwa_225f7d20.webp",
    title: "Mieszkanie Pana Krzysztofa",
    alt: "Kuchnia nowoczesna na wymiar Warszawa — realizacja Matt Kuchnie, meble Nobilia",
    location: "Warszawa",
    year: "2024",
    category: "nowoczesne",
    size: "normal",
  },
  {
    id: 9,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/gallery-natalia-adam-konstancin_7039403e.webp",
    title: "Dom Natalii i Adama",
    alt: "Kuchnia klasyczna na wymiar Konstancin-Jeziorna — realizacja Matt Kuchnie",
    location: "Konstancin-Jeziorna",
    year: "2024",
    category: "klasyczne",
    size: "wide",
  },
  {
    id: 10,
    src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/gallery-pawel-dobre_14d090fc.webp",
    title: "Dom Pana Pawła",
    alt: "Kuchnia industrialna na wymiar — Dobre, projekt Matt Kuchnie, meble Nobilia",
    location: "Dobre",
    year: "2023",
    category: "industrialne",
    size: "normal",
  },
];

const FILTER_KEYS = ["all", "nowoczesne", "klasyczne", "industrialne", "skandynawskie"] as const;
type FilterKey = (typeof FILTER_KEYS)[number];

export default function GallerySection() {
  const { t } = useLanguage();
  const FILTERS = FILTER_KEYS.map((key, i) => ({ key, label: t.gallery.filters[i] }));
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isLoaded, setIsLoaded] = useState<Record<number, boolean>>({});
  const lightboxRef = useRef<HTMLDivElement>(null);

  const filtered =
    activeFilter === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  }, [lightboxIndex, filtered.length]);

  const goPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (lightboxIndex - 1 + filtered.length) % filtered.length
    );
  }, [lightboxIndex, filtered.length]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, goNext, goPrev]);

  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  const currentItem =
    lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <section
      id="projekty"
      style={{
        background: "linear-gradient(180deg, #0a0a0a 0%, #080808 100%)",
        padding: "clamp(5rem, 10vw, 10rem) 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background watermark */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontSize: "clamp(8rem, 20vw, 22rem)",
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 700,
          color: "rgba(201,169,110,0.03)",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          userSelect: "none",
          letterSpacing: "0.1em",
        }}
      >
        GALERIA
      </div>

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ marginBottom: "4rem" }}>
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "0.7rem",
              letterSpacing: "0.3em",
              color: "#C9A96E",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            {t.gallery.tag.toUpperCase()}
          </p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              fontWeight: 600,
              color: "#F5F0E8",
              lineHeight: 1.1,
              margin: 0,
              marginBottom: "1rem",
            }}
          >
            {t.gallery.title}{" "}
            <em
              style={{
                fontStyle: "italic",
                background:
                  "linear-gradient(135deg, #C9A96E 0%, #E8D5A3 50%, #C9A96E 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {t.gallery.titleItalic}
            </em>
          </h2>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(1rem, 1.5vw, 1.3rem)",
              fontStyle: "italic",
              color: "rgba(245,240,232,0.65)",
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            {t.gallery.tagline}
          </p>
          {/* Gold divider */}
          <div
            style={{
              width: "4rem",
              height: "1px",
              background:
                "linear-gradient(90deg, #C9A96E, transparent)",
              marginTop: "2rem",
            }}
          />
        </div>

        {/* Filter Bar */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem",
            marginBottom: "3rem",
          }}
        >
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                padding: "0.6rem 1.5rem",
                border:
                  activeFilter === f.key
                    ? "1px solid #C9A96E"
                    : "1px solid rgba(201,169,110,0.25)",
                background:
                  activeFilter === f.key
                    ? "linear-gradient(135deg, rgba(201,169,110,0.15), rgba(201,169,110,0.05))"
                    : "transparent",
                color: activeFilter === f.key ? "#C9A96E" : "rgba(245,240,232,0.78)",
                cursor: "pointer",
                transition: "all 0.3s ease",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                if (activeFilter !== f.key) {
                  (e.currentTarget as HTMLButtonElement).style.color = "#C9A96E";
                  (e.currentTarget as HTMLButtonElement).style.borderColor =
                    "rgba(201,169,110,0.6)";
                }
              }}
              onMouseLeave={(e) => {
                if (activeFilter !== f.key) {
                  (e.currentTarget as HTMLButtonElement).style.color =
                    "rgba(245,240,232,0.78)";
                  (e.currentTarget as HTMLButtonElement).style.borderColor =
                    "rgba(201,169,110,0.25)";
                }
              }}
            >
              {f.label}
              {activeFilter === f.key && (
                <span
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: "2px",
                    background:
                      "linear-gradient(90deg, transparent, #C9A96E, transparent)",
                  }}
                />
              )}
            </button>
          ))}
          <span
            style={{
              marginLeft: "auto",
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "1rem",
              letterSpacing: "0.1em",
              color: "rgba(201,169,110,0.7)",
              alignSelf: "center",
            }}
          >
            {filtered.length} {t.gallery.count}
          </span>
        </div>

        {/* Masonry Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              columns: "auto 320px",
              columnGap: "1rem",
              columnFill: "balance",
            }}
          >
            {filtered.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                style={{
                  breakInside: "avoid",
                  marginBottom: "1rem",
                  position: "relative",
                  cursor: "pointer",
                  overflow: "hidden",
                  display: "block",
                }}
                onClick={() => openLightbox(index)}
                className="gallery-item"
              >
                {/* Image */}
                <div
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    background: "#111",
                  }}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    onLoad={() =>
                      setIsLoaded((prev) => ({ ...prev, [item.id]: true }))
                    }
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      transition: "transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94)",
                      opacity: isLoaded[item.id] ? 1 : 0,
                      transitionProperty: "transform, opacity",
                    }}
                  />
                  {/* Skeleton loader */}
                  {!isLoaded[item.id] && (
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(90deg, #111 25%, #1a1a1a 50%, #111 75%)",
                        backgroundSize: "200% 100%",
                        animation: "shimmer 1.5s infinite",
                        minHeight: "200px",
                      }}
                    />
                  )}

                  {/* Hover overlay */}
                  <div
                    className="gallery-overlay"
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.85) 100%)",
                      opacity: 0,
                      transition: "opacity 0.4s ease",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-end",
                      padding: "1.5rem",
                    }}
                  >
                    {/* Zoom icon */}
                    <div
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%) scale(0.8)",
                        transition: "transform 0.3s ease",
                        width: "3rem",
                        height: "3rem",
                        border: "1px solid rgba(201,169,110,0.6)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#C9A96E",
                      }}
                      className="gallery-zoom"
                    >
                      <ZoomIn size={18} />
                    </div>

                    {/* Info */}
                    <div>
                      <p
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontSize: "1.2rem",
                          fontWeight: 600,
                          color: "#F5F0E8",
                          margin: "0 0 0.25rem",
                          transform: "translateY(8px)",
                          transition: "transform 0.3s ease",
                        }}
                        className="gallery-title"
                      >
                        {item.title}
                      </p>
                      <p
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          fontSize: "0.65rem",
                          letterSpacing: "0.2em",
                          color: "#C9A96E",
                          textTransform: "uppercase",
                          margin: 0,
                          transform: "translateY(8px)",
                          transition: "transform 0.3s ease 0.05s",
                        }}
                        className="gallery-meta"
                      >
                        {item.location} · {item.year}
                      </p>
                    </div>
                  </div>

                  {/* Category badge */}
                  <div
                    style={{
                      position: "absolute",
                      top: "1rem",
                      right: "1rem",
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: "0.6rem",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "#C9A96E",
                      background: "rgba(0,0,0,0.6)",
                      backdropFilter: "blur(8px)",
                      padding: "0.3rem 0.7rem",
                      border: "1px solid rgba(201,169,110,0.3)",
                    }}
                  >
                    {item.category}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ===== LIGHTBOX ===== */}
      <AnimatePresence>
        {lightboxIndex !== null && currentItem && (
          <motion.div
            ref={lightboxRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 9999,
              background: "rgba(0,0,0,0.97)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeLightbox();
            }}
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              style={{
                position: "absolute",
                top: "1.5rem",
                right: "1.5rem",
                background: "transparent",
                border: "1px solid rgba(201,169,110,0.4)",
                color: "#C9A96E",
                width: "2.8rem",
                height: "2.8rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all 0.2s",
                zIndex: 10,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(201,169,110,0.15)";
                (e.currentTarget as HTMLButtonElement).style.borderColor = "#C9A96E";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "rgba(201,169,110,0.4)";
              }}
            >
              <X size={18} />
            </button>

            {/* Counter */}
            <div
              style={{
                position: "absolute",
                top: "1.8rem",
                left: "50%",
                transform: "translateX(-50%)",
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "0.65rem",
                letterSpacing: "0.25em",
                color: "rgba(201,169,110,0.6)",
                textTransform: "uppercase",
              }}
            >
              {lightboxIndex + 1} / {filtered.length}
            </div>

            {/* Prev */}
            <button
              onClick={goPrev}
              style={{
                position: "absolute",
                left: "1.5rem",
                top: "50%",
                transform: "translateY(-50%)",
                background: "transparent",
                border: "1px solid rgba(201,169,110,0.3)",
                color: "#C9A96E",
                width: "3rem",
                height: "3rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all 0.2s",
                zIndex: 10,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(201,169,110,0.1)";
                (e.currentTarget as HTMLButtonElement).style.borderColor = "#C9A96E";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "rgba(201,169,110,0.3)";
              }}
            >
              <ChevronLeft size={20} />
            </button>

            {/* Next */}
            <button
              onClick={goNext}
              style={{
                position: "absolute",
                right: "1.5rem",
                top: "50%",
                transform: "translateY(-50%)",
                background: "transparent",
                border: "1px solid rgba(201,169,110,0.3)",
                color: "#C9A96E",
                width: "3rem",
                height: "3rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all 0.2s",
                zIndex: 10,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(201,169,110,0.1)";
                (e.currentTarget as HTMLButtonElement).style.borderColor = "#C9A96E";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "rgba(201,169,110,0.3)";
              }}
            >
              <ChevronRight size={20} />
            </button>

            {/* Main image */}
            <motion.div
              key={currentItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{
                maxWidth: "min(90vw, 1100px)",
                maxHeight: "75vh",
                position: "relative",
              }}
            >
              <img
                src={currentItem.src}
                alt={currentItem.alt}
                style={{
                  maxWidth: "100%",
                  maxHeight: "75vh",
                  objectFit: "contain",
                  display: "block",
                  boxShadow: "0 0 80px rgba(0,0,0,0.8)",
                }}
              />
              {/* Gold corner accents */}
              {[
                { top: 0, left: 0, borderTop: "1px solid #C9A96E", borderLeft: "1px solid #C9A96E" },
                { top: 0, right: 0, borderTop: "1px solid #C9A96E", borderRight: "1px solid #C9A96E" },
                { bottom: 0, left: 0, borderBottom: "1px solid #C9A96E", borderLeft: "1px solid #C9A96E" },
                { bottom: 0, right: 0, borderBottom: "1px solid #C9A96E", borderRight: "1px solid #C9A96E" },
              ].map((style, i) => (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    width: "1.5rem",
                    height: "1.5rem",
                    ...style,
                  }}
                />
              ))}
            </motion.div>

            {/* Info bar */}
            <motion.div
              key={`info-${currentItem.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.15 }}
              style={{
                marginTop: "2rem",
                textAlign: "center",
              }}
            >
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(1.3rem, 3vw, 1.8rem)",
                  fontWeight: 600,
                  color: "#F5F0E8",
                  margin: "0 0 0.5rem",
                }}
              >
                {currentItem.title}
              </h3>
              <div
                style={{
                  display: "flex",
                  gap: "2rem",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "0.65rem",
                    letterSpacing: "0.2em",
                    color: "#C9A96E",
                    textTransform: "uppercase",
                  }}
                >
                  {currentItem.location}
                </span>
                <span
                  style={{
                    width: "1px",
                    height: "12px",
                    background: "rgba(201,169,110,0.3)",
                  }}
                />
                <span
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "0.65rem",
                    letterSpacing: "0.2em",
                    color: "rgba(245,240,232,0.75)",
                    textTransform: "uppercase",
                  }}
                >
                  {currentItem.year}
                </span>
                <span
                  style={{
                    width: "1px",
                    height: "12px",
                    background: "rgba(201,169,110,0.3)",
                  }}
                />
                <span
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "0.65rem",
                    letterSpacing: "0.2em",
                    color: "rgba(245,240,232,0.75)",
                    textTransform: "uppercase",
                  }}
                >
                  {currentItem.category}
                </span>
              </div>
            </motion.div>

            {/* Thumbnail strip */}
            <div
              style={{
                position: "absolute",
                bottom: "1.5rem",
                left: "50%",
                transform: "translateX(-50%)",
                display: "flex",
                gap: "0.4rem",
                maxWidth: "80vw",
                overflowX: "auto",
                padding: "0.5rem",
              }}
            >
              {filtered.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => setLightboxIndex(i)}
                  style={{
                    width: "3rem",
                    height: "2.2rem",
                    flexShrink: 0,
                    padding: 0,
                    border:
                      i === lightboxIndex
                        ? "1px solid #C9A96E"
                        : "1px solid rgba(255,255,255,0.1)",
                    overflow: "hidden",
                    cursor: "pointer",
                    opacity: i === lightboxIndex ? 1 : 0.4,
                    transition: "all 0.2s",
                    background: "transparent",
                  }}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Post-gallery CTA */}
      <div
        style={{
          marginTop: "5rem",
          textAlign: "center",
          padding: "4rem 2rem",
          borderTop: "1px solid rgba(201,169,110,0.12)",
          borderBottom: "1px solid rgba(201,169,110,0.12)",
        }}
      >
        <div style={{ width: "40px", height: "1px", background: "linear-gradient(90deg, transparent, #C9A96E, transparent)", margin: "0 auto 2.5rem" }} />
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(1.8rem, 3vw, 3rem)",
            fontWeight: 600,
            color: "#F0EBE0",
            marginBottom: "0.75rem",
            lineHeight: 1.2,
          }}
        >
          {t.gallery.ctaTitle}
        </h3>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(1.2rem, 2vw, 1.6rem)",
            fontWeight: 400,
            fontStyle: "italic",
            background: "linear-gradient(135deg, #C9A96E 0%, #E8C97A 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            marginBottom: "1.5rem",
          }}
        >
          {t.gallery.ctaSubtitle}
        </p>
        <p
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "0.9rem",
            fontWeight: 400,
            lineHeight: 1.8,
            color: "rgba(240,235,224,0.65)",
            maxWidth: "480px",
            margin: "0 auto 2.5rem",
          }}
        >
          {t.gallery.ctaDesc}
        </p>
        <a
          href="#kontakt"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "0.65rem",
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#080808",
            textDecoration: "none",
            padding: "0.85rem 2.2rem",
            background: "linear-gradient(135deg, #C9A96E 0%, #E8D5A3 100%)",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLAnchorElement;
            el.style.background = "linear-gradient(135deg, #E8D5A3 0%, #C9A96E 100%)";
            el.style.transform = "translateY(-2px)";
            el.style.boxShadow = "0 8px 30px rgba(201,169,110,0.35)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLAnchorElement;
            el.style.background = "linear-gradient(135deg, #C9A96E 0%, #E8D5A3 100%)";
            el.style.transform = "translateY(0)";
            el.style.boxShadow = "none";
          }}
        >
          {t.gallery.cta}
        </a>
      </div>

      {/* CSS for hover effects */}
      <style>{`
        .gallery-item:hover .gallery-overlay {
          opacity: 1 !important;
        }
        .gallery-item:hover img {
          transform: scale(1.05);
        }
        .gallery-item:hover .gallery-zoom {
          transform: translate(-50%, -50%) scale(1) !important;
        }
        .gallery-item:hover .gallery-title {
          transform: translateY(0) !important;
        }
        .gallery-item:hover .gallery-meta {
          transform: translateY(0) !important;
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </section>
  );
}
