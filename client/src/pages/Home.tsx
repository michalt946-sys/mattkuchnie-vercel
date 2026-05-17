/* ============================================================
   MATT KUCHNIE — HOME PAGE
   Design: Złoty Atelier — Contemporary Baroque meets Brutalist Typography
   Dark background (#080808), gold accents (#C9A96E), ivory text (#F0EBE0)
   Fonts: Cormorant Garamond (display) + Montserrat (body)
   ============================================================ */

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCountUp } from "@/hooks/useCountUp";
import { Phone, Mail, Instagram, Facebook, ChevronDown, X, Share2 } from "lucide-react";
import GallerySection from "@/components/GallerySection";
import GalleryLightbox from "@/components/GalleryLightbox";
import ProjectModal, { type Project } from "@/components/ProjectModal";
import TestimonialsSection from "@/components/TestimonialsSection";
import ProcessSection from "@/components/ProcessSection";
import StickyCTABar from "@/components/StickyCTABar";
import FAQSection from "@/components/FAQSection";
import BrandsSection from "@/components/BrandsSection";
import InspirationSection from "@/components/InspirationSection";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  trackCtaClick,
  trackScrollToContact,
  trackPhoneClick,
  trackEmailClick,
  trackSocialClick,
  trackLeadGenerated,
} from "@/lib/analytics";

// Image CDN URLs
const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/hero-kitchen-v2_81235cd7.webp";
const ABOUT_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/about-kitchen-styled_98bc5a50.webp";
const DESIGN_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/style-klasyczne-styled_04bb83f9.webp";
const CLASSIC_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/brands-quality-styled_2c396ea5.webp";
const MODERN_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/style-nowoczesne-styled_9766d231.webp";

// Gallery images — wizualizacje i realizacje
const GALLERY_IMGS: { src: string; alt: string; badge?: string; label?: string }[] = [
  {
    src: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663557567248/KcZIQbHOtkUfxSQt.jpg",
    alt: "Realizacja kuchni na wymiar Warszawa — Pani Anastazja, Segment Góraszka",
    badge: "Realizacja",
    label: "Pani Anastazja · Segment Góraszka",
  },
  {
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    alt: "Wizualizacja kuchni nowoczesnej na wymiar Warszawa — Matt Kuchnie",
    badge: "Wizualizacja",
  },
  {
    src: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&q=80",
    alt: "Wizualizacja kuchni klasycznej na wymiar — meble kuchenne Nobilia",
    badge: "Wizualizacja",
  },
  {
    src: "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80",
    alt: "Wizualizacja kuchni z wyspą na wymiar Warszawa — Matt Kuchnie",
    badge: "Wizualizacja",
  },
  {
    src: "https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?w=800&q=80",
    alt: "Wizualizacja kuchni otwartej na wymiar — projekt Matt Kuchnie Warszawa",
    badge: "Wizualizacja",
  },
];

// Projects data — dedykowane modale z wizualizacją i realizacją
const PROJECTS: Project[] = [
  {
    id: "anastazja-goraszka",
    title: "Pani Anastazja",
    subtitle: "Segment Góraszka",
    images: [
      {
        src: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663557567248/LiNQXPrKywrwSXgB.webp",
        alt: "Wizualizacja kuchni na wymiar — Pani Anastazja, Segment Góraszka, Matt Kuchnie",
        type: "Wizualizacja",
      },
      {
        src: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663557567248/KcZIQbHOtkUfxSQt.jpg",
        alt: "Realizacja kuchni na wymiar Warszawa — Pani Anastazja, Segment Góraszka",
        type: "Realizacja",
      },
    ],
  },
];

// Hook for scroll reveal
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const elements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

// Language toggle button
function LangToggle() {
  const { lang, toggleLang } = useLanguage();
  return (
    <button
      onClick={toggleLang}
      aria-label={lang === "pl" ? "Switch to English" : "Przełącz na Polski"}
      style={{
        fontFamily: "'Montserrat', sans-serif",
        fontSize: "0.72rem",
        fontWeight: 600,
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        background: "none",
        border: "1px solid rgba(201,169,110,0.3)",
        color: "rgba(240,235,224,0.7)",
        padding: "0.4rem 0.85rem",
        cursor: "pointer",
        transition: "all 0.3s ease",
        display: "flex",
        alignItems: "center",
        gap: "0.4rem",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C9A96E"; e.currentTarget.style.color = "#C9A96E"; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,169,110,0.3)"; e.currentTarget.style.color = "rgba(240,235,224,0.7)"; }}
    >
      <span style={{ color: lang === "pl" ? "#C9A96E" : "rgba(240,235,224,0.4)" }}>PL</span>
      <span style={{ color: "rgba(201,169,110,0.3)" }}>|</span>
      <span style={{ color: lang === "en" ? "#C9A96E" : "rgba(240,235,224,0.4)" }}>EN</span>
    </button>
  );
}

// Navigation component
function Navigation() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const navLinks = [
    { label: t.nav.about, href: "#o-nas", num: "01" },
    { label: t.nav.offer, href: "#oferta", num: "02" },
    { label: t.nav.kitchens, href: "#kuchnie", num: "03" },
    { label: t.nav.projects, href: "#projekty", num: "04" },
    { label: t.inspirations.title, href: "#inspiracje", num: "05" },
    { label: t.nav.contact, href: "#kontakt", num: "06" },
  ];

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? "rgba(8, 8, 8, 0.97)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(201, 169, 110, 0.1)" : "none",
        }}
      >
        <div className="container">
          <div className="flex items-center justify-between" style={{ height: scrolled ? "72px" : "96px", transition: "height 0.5s ease" }}>
            {/* Logo */}
            <a href="#" style={{ zIndex: 60, position: "relative", display: "flex", alignItems: "center", gap: "0.75rem", textDecoration: "none" }}>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/logo-matt-v2-NswwdUvbLWuxEdzg8TKADw.webp"
                alt="Matt Kuchnie — meble kuchenne na wymiar Warszawa"
                style={{ height: scrolled ? "48px" : "60px", width: "auto", transition: "height 0.5s ease" }}
              />
              <div style={{ display: "flex", flexDirection: "column", lineHeight: 1, alignItems: "center" }}>
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: scrolled ? "1.2rem" : "1.4rem", fontWeight: 700, letterSpacing: "0.12em", color: "#F0EBE0", transition: "font-size 0.5s ease" }}>MATT</span>
                <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "0.5rem", fontWeight: 500, letterSpacing: "0.4em", color: "#C9A96E", textTransform: "uppercase", marginTop: "2px", textAlign: "center" }}>KUCHNIE</span>
              </div>
            </a>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "0.78rem", fontWeight: 500, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(240, 235, 224, 0.82)", textDecoration: "none", transition: "color 0.3s ease" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A96E")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(240, 235, 224, 0.75)")}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Desktop CTA + Social */}
            <div className="hidden lg:flex items-center gap-6">
              <LangToggle />
              <a href="https://www.instagram.com/matt_kuchnie/" target="_blank" rel="noopener noreferrer" onClick={() => trackSocialClick("instagram")} style={{ color: "rgba(240, 235, 224, 0.75)", transition: "color 0.3s ease" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A96E")} onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(240, 235, 224, 0.75)")}><Instagram size={18} /></a>
              <a href="https://www.facebook.com/profile.php?id=100090304300220" target="_blank" rel="noopener noreferrer" onClick={() => trackSocialClick("facebook")} style={{ color: "rgba(240, 235, 224, 0.75)", transition: "color 0.3s ease" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A96E")} onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(240, 235, 224, 0.75)")}><Facebook size={18} /></a>
              <a href="tel:728502812" className="btn-luxury" onClick={() => trackPhoneClick("728502812")} style={{ padding: "0.65rem 1.6rem", fontSize: "0.72rem" }}>{t.nav.callUs}</a>
            </div>

            {/* Hamburger button — mobile only */}
            <button
              className="lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileOpen}
              style={{
                position: "relative",
                zIndex: 60,
                width: "44px",
                height: "44px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "5px",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px",
              }}
            >
              {/* Animated hamburger lines */}
              <span style={{
                display: "block",
                width: "22px",
                height: "1.5px",
                background: "#C9A96E",
                transition: "all 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                transformOrigin: "center",
                transform: mobileOpen ? "translateY(6.5px) rotate(45deg)" : "none",
              }} />
              <span style={{
                display: "block",
                width: "16px",
                height: "1.5px",
                background: "#C9A96E",
                transition: "all 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                alignSelf: "flex-end",
                opacity: mobileOpen ? 0 : 1,
                transform: mobileOpen ? "scaleX(0)" : "scaleX(1)",
              }} />
              <span style={{
                display: "block",
                width: "22px",
                height: "1.5px",
                background: "#C9A96E",
                transition: "all 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                transformOrigin: "center",
                transform: mobileOpen ? "translateY(-6.5px) rotate(-45deg)" : "none",
              }} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile side drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMobileOpen(false)}
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 55,
                background: "rgba(0,0,0,0.75)",
                backdropFilter: "blur(4px)",
              }}
            />

            {/* Drawer panel */}
            <motion.div
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{
                position: "fixed",
                top: 0,
                right: 0,
                bottom: 0,
                zIndex: 56,
                width: "min(85vw, 360px)",
                background: "#0D0D0D",
                borderLeft: "1px solid rgba(201,169,110,0.15)",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
              }}
            >
              {/* Gold top accent line */}
              <div style={{ height: "2px", background: "linear-gradient(90deg, transparent, #C9A96E, transparent)" }} />

              {/* Drawer header */}
              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "1.5rem 2rem",
                borderBottom: "1px solid rgba(201,169,110,0.08)",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                  <img
                    src="https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/logo-matt-v2-NswwdUvbLWuxEdzg8TKADw.webp"
                    alt="Matt Kuchnie — meble kuchenne na wymiar Warszawa"
                    style={{ height: "52px", width: "auto" }}
                  />
                  <div style={{ display: "flex", flexDirection: "column", lineHeight: 1, alignItems: "center" }}>
                    <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", fontWeight: 700, letterSpacing: "0.12em", color: "#F0EBE0" }}>MATT</span>
                    <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "0.5rem", fontWeight: 500, letterSpacing: "0.4em", color: "#C9A96E", textTransform: "uppercase", marginTop: "2px", textAlign: "center" }}>KUCHNIE</span>
                  </div>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label={t.nav.closeMenu}
                  style={{
                    width: "36px",
                    height: "36px",
                    border: "1px solid rgba(201,169,110,0.2)",
                    borderRadius: "50%",
                    background: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(240,235,224,0.6)",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => { const el = e.currentTarget; el.style.borderColor = "rgba(201,169,110,0.6)"; el.style.color = "#C9A96E"; }}
                  onMouseLeave={(e) => { const el = e.currentTarget; el.style.borderColor = "rgba(201,169,110,0.2)"; el.style.color = "rgba(240,235,224,0.6)"; }}
                >
                  <X size={14} />
                </button>
              </div>

              {/* Nav links */}
              <nav style={{ flex: 1, padding: "2.5rem 2rem", display: "flex", flexDirection: "column", gap: "0" }}>
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.07, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "1.1rem 0",
                      borderBottom: "1px solid rgba(201,169,110,0.07)",
                      textDecoration: "none",
                      color: "rgba(240,235,224,0.75)",
                      transition: "color 0.3s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A96E")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(240,235,224,0.75)")}
                  >
                    <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", fontWeight: 600, letterSpacing: "0.02em" }}>
                      {link.label}
                    </span>
                    <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "0.55rem", letterSpacing: "0.2em", color: "rgba(201,169,110,0.4)" }}>
                      {link.num}
                    </span>
                  </motion.a>
                ))}
              </nav>

              {/* Drawer footer */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                style={{
                  padding: "2rem",
                  borderTop: "1px solid rgba(201,169,110,0.08)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                }}
              >
                {/* Phone CTA */}
                <a
                  href="tel:728502812"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "0.9rem 1.5rem",
                    background: "linear-gradient(135deg, #C9A96E 0%, #E8D5A3 50%, #C9A96E 100%)",
                    backgroundSize: "200% 200%",
                    color: "#080808",
                    textDecoration: "none",
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                  }}
                >
                  <Phone size={14} />
                  728 502 812
                </a>

                {/* Language toggle in mobile drawer */}
                <div style={{ marginBottom: "0.5rem" }}>
                  <LangToggle />
                </div>

              {/* Social links */}
                <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                  <a href="https://www.instagram.com/matt_kuchnie/" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(240,235,224,0.4)", transition: "color 0.3s ease" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A96E")} onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(240,235,224,0.4)")}><Instagram size={18} /></a>
                  <a href="https://www.facebook.com/profile.php?id=100090304300220" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(240,235,224,0.4)", transition: "color 0.3s ease" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A96E")} onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(240,235,224,0.4)")}><Facebook size={18} /></a>
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "0.55rem", letterSpacing: "0.15em", color: "rgba(240,235,224,0.2)", textTransform: "uppercase", marginLeft: "auto" }}>Warszawa · 2008</span>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// Hero Section
function HeroSection() {
  const { t } = useLanguage();
  const imgRef = useRef<HTMLImageElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (rafRef.current !== null) return; // już zaplanowana klatka
      rafRef.current = requestAnimationFrame(() => {
        if (imgRef.current) {
          const offset = window.scrollY * 0.1;
          imgRef.current.style.transform = `translateY(${offset}px) scale(1.08)`;
        }
        rafRef.current = null;
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        height: "100vh",
        minHeight: "700px",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* Hero image — pełnoekranowe tło, cover z kadrowaniem na środek kuchni */}
      <img
        ref={imgRef}
        src={HERO_IMG}
        alt="Kuchnia na wymiar Warszawa — Matt Kuchnie, meble kuchenne Nobilia"
        loading="eager"
        fetchPriority="high"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center 55%",
          filter: "brightness(0.88) contrast(1.06) saturate(0.93)",
          transform: "translateY(0px) scale(1.08)",
          transformOrigin: "center center",
          willChange: "transform",
        }}
      />

      {/* Gradient overlay — ciemny z lekkim złotym odcieniem pasującym do nowego zdjęcia */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to right, rgba(6,5,4,0.88) 0%, rgba(8,7,5,0.55) 55%, rgba(8,7,5,0.25) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(6,5,4,0.75) 0%, transparent 55%)",
        }}
      />
      {/* Subtelny złoty odcień dopasowujący do akcentów kuchni */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 70% 50%, rgba(201,169,110,0.06) 0%, transparent 65%)",
          mixBlendMode: "screen",
        }}
      />

      {/* Content */}
      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div style={{ maxWidth: "680px" }}>
          {/* Feature tags */}
          <div className="flex flex-wrap gap-4 mb-8">
            {[t.hero.badge1, t.hero.badge2, t.hero.badge3].map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "0.6rem",
                  fontWeight: 500,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#C9A96E",
                  borderLeft: "1px solid rgba(201, 169, 110, 0.5)",
                  paddingLeft: "0.75rem",
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Main heading */}
          <h1
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(3.5rem, 8vw, 7rem)",
              fontWeight: 600,
              lineHeight: 1.0,
              color: "#F0EBE0",
              marginBottom: "0.5rem",
              letterSpacing: "-0.01em",
            }}
          >
            {t.hero.title1}
          </h1>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(3.5rem, 8vw, 7rem)",
              fontWeight: 400,
              fontStyle: "italic",
              lineHeight: 1.0,
              marginBottom: "2rem",
              letterSpacing: "-0.01em",
              background: "linear-gradient(135deg, #C9A96E 0%, #E8C97A 50%, #C9A96E 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {t.hero.title2}
          </h2>

          {/* Gold line */}
          <div style={{ width: "80px", height: "1px", background: "linear-gradient(90deg, #C9A96E, transparent)", marginBottom: "2rem" }} />

          {/* Subtitle */}
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.35rem",
              fontWeight: 400,
              fontStyle: "italic",
              color: "rgba(240, 235, 224, 0.8)",
              marginBottom: "3rem",
              lineHeight: 1.6,
            }}
          >
            {t.hero.subtitle}
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col gap-4">
            {/* Primary CTA + subtext grouped together */}
            <div className="flex flex-col gap-2">
              <a href="#kontakt" className="btn-luxury-filled" onClick={() => { trackCtaClick(t.hero.cta1, "hero"); trackScrollToContact(); }} style={{ alignSelf: "flex-start" }}>
                {t.hero.cta1}
              </a>
              <p style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "0.65rem",
                letterSpacing: "0.05em",
                color: "rgba(240,235,224,0.5)",
                margin: 0,
                lineHeight: 1.6,
              }}>
                {t.hero.cta1Subtext}
              </p>
            </div>
            {/* Secondary CTA */}
            <a href="#o-nas" className="btn-luxury" onClick={() => trackCtaClick(t.hero.cta2, "hero")} style={{ alignSelf: "flex-start" }}>
              {t.hero.cta2}
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          zIndex: 2,
          animation: "bounce 2s infinite",
        }}
      >
        <span
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "0.55rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "rgba(201, 169, 110, 0.6)",
          }}
        >
          {t.hero.scroll}
        </span>
        <ChevronDown size={16} style={{ color: "rgba(201, 169, 110, 0.6)" }} />
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(8px); }
        }
      `}</style>
    </section>
  );
}

// Animated stat item — single counter with suffix
function AnimatedStat({
  end,
  suffix,
  prefix,
  label,
  duration,
  delay,
  borderRight,
}: {
  end: number;
  suffix?: string;
  prefix?: string;
  label: string;
  duration?: number;
  delay?: number;
  borderRight?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const count = useCountUp(ref, { end, duration: duration ?? 2000, delay: delay ?? 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        padding: "2.5rem 2rem",
        textAlign: "center",
        borderRight: borderRight ? "1px solid rgba(201, 169, 110, 0.1)" : "none",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: `opacity 0.7s ease ${(delay ?? 0) / 1000 + 0.1}s, transform 0.7s ease ${(delay ?? 0) / 1000 + 0.1}s`,
      }}
    >
      <div
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(2rem, 4vw, 3rem)",
          fontWeight: 600,
          background: "linear-gradient(135deg, #C9A96E 0%, #E8C97A 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          lineHeight: 1,
          marginBottom: "0.5rem",
          letterSpacing: "-0.01em",
          minHeight: "3.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {prefix ?? ""}{count}{suffix ?? ""}
      </div>
      <div
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: "0.6rem",
          fontWeight: 500,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "rgba(240, 235, 224, 0.75)",
        }}
      >
        {label}
      </div>
    </div>
  );
}

// Stats bar
function StatsBar() {
  const { t } = useLanguage();
  return (
    <div
      style={{
        background: "#0F0F0F",
        borderTop: "1px solid rgba(201, 169, 110, 0.15)",
        borderBottom: "1px solid rgba(201, 169, 110, 0.15)",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "0",
          }}
          className="md:grid-cols-4"
        >
          <AnimatedStat end={2008} label={t.stats.since} duration={1800} delay={0} borderRight />
          <AnimatedStat end={15} suffix="+" label={t.stats.yearsLabel} duration={1600} delay={150} borderRight />
          <AnimatedStat end={1000} suffix="+" label={t.stats.projectsLabel} duration={2200} delay={300} borderRight />
          <AnimatedStat end={100} suffix="%" label={t.stats.satisfactionLabel} duration={1500} delay={450} />
        </div>
      </div>
    </div>
  );
}

// About Section
function AboutSection() {
  const { t } = useLanguage();
  return (
    <section id="o-nas" style={{ padding: "8rem 0", background: "#080808", position: "relative", overflow: "hidden" }}>
      {/* Watermark */}
      <div
        className="watermark-text"
        style={{ top: "50%", left: "-5%", transform: "translateY(-50%)" }}
      >
        MATT
      </div>

      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "6rem",
            alignItems: "center",
          }}
          className="grid-cols-1 lg:grid-cols-2"
        >
          {/* Left: Image */}
          <div className="reveal-left img-luxury" style={{ position: "relative" }}>
            <img
              src={ABOUT_IMG}
              alt="Projektowanie kuchni na wymiar Warszawa — Matt Kuchnie, rzemiosło i precyzja od 2008"
              style={{
                width: "100%",
                height: "600px",
                objectFit: "cover",
                display: "block",
              }}
            />
            {/* Gold frame accent */}
            <div
              style={{
                position: "absolute",
                bottom: "-20px",
                right: "-20px",
                width: "60%",
                height: "60%",
                border: "1px solid rgba(201, 169, 110, 0.25)",
                zIndex: -1,
              }}
            />
            {/* Year badge */}
            <div
              style={{
                position: "absolute",
                top: "2rem",
                left: "-1.5rem",
                background: "linear-gradient(135deg, #C9A96E 0%, #E8C97A 100%)",
                padding: "1.5rem",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "2rem",
                  fontWeight: 700,
                  color: "#080808",
                  lineHeight: 1,
                }}
              >
                2008
              </div>
              <div
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "0.5rem",
                  fontWeight: 600,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#080808",
                  marginTop: "4px",
                }}
              >
                od roku
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="reveal-right">
            <p className="section-label" style={{ marginBottom: "1.5rem" }}>{t.about.tag}</p>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(2.5rem, 4vw, 4rem)",
                fontWeight: 600,
                lineHeight: 1.1,
                color: "#F0EBE0",
                marginBottom: "1rem",
              }}
            >
              {t.about.title1}
            </h2>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(2.5rem, 4vw, 4rem)",
                fontWeight: 400,
                fontStyle: "italic",
                lineHeight: 1.1,
                marginBottom: "2rem",
                background: "linear-gradient(135deg, #C9A96E 0%, #E8C97A 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {t.about.title2}
            </h2>

            <div style={{ width: "60px", height: "1px", background: "linear-gradient(90deg, #C9A96E, transparent)", marginBottom: "2rem" }} />

            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "1rem",
                fontWeight: 400,
                lineHeight: 2.0,
                color: "rgba(240, 235, 224, 0.85)",
                marginBottom: "2rem",
              }}
            >
              {t.about.body1}
            </p>

            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "1rem",
                fontWeight: 400,
                lineHeight: 2.0,
                color: "rgba(240, 235, 224, 0.85)",
                marginBottom: "3rem",
              }}
            >
              {t.about.body2}
            </p>

            <a href="#kontakt" className="btn-luxury" onClick={() => { trackCtaClick(t.about.cta, "o-nas"); trackScrollToContact(); }}>
              {t.about.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// Quality Banner
function QualityBanner() {
  const { t } = useLanguage();
  return (
    <div
      style={{
        position: "relative",
        padding: "6rem 0",
        overflow: "hidden",
        background: "#0A0A0A",
        borderTop: "1px solid rgba(201, 169, 110, 0.1)",
        borderBottom: "1px solid rgba(201, 169, 110, 0.1)",
      }}
    >
      {/* Background text */}
      <div
        className="watermark-text"
        style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)", color: "rgba(201, 169, 110, 0.04)" }}
      >
        JAKOŚĆ
      </div>

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center" }}>
          <p className="section-label" style={{ marginBottom: "1.5rem" }}>{t.quality.tag}</p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.5rem, 5vw, 5rem)",
              fontWeight: 600,
              color: "#F0EBE0",
              lineHeight: 1.1,
              marginBottom: "1.5rem",
            }}
          >
            {t.quality.title}
          </h2>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.25rem",
              fontWeight: 400,
              fontStyle: "italic",
              color: "rgba(240, 235, 224, 0.78)",
              maxWidth: "600px",
              margin: "0 auto",
              lineHeight: 2.0,
            }}
          >
            {t.quality.subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}

// Projects Section
function ProjectsSection() {
  const { t } = useLanguage();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const total = GALLERY_IMGS.length;
  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () => setLightboxIndex((i) => (i !== null ? (i - 1 + total) % total : 0));
  const nextImage = () => setLightboxIndex((i) => (i !== null ? (i + 1) % total : 0));
  // Handle thumbnail strip goto events
  useEffect(() => {
    const handler = (e: Event) => {
      const idx = (e as CustomEvent<number>).detail;
      setLightboxIndex(idx);
    };
    window.addEventListener("lightbox-goto", handler);
    return () => window.removeEventListener("lightbox-goto", handler);
  }, []);
  return (
    <>
    <GalleryLightbox
      items={GALLERY_IMGS}
      activeIndex={lightboxIndex}
      onClose={closeLightbox}
      onPrev={prevImage}
      onNext={nextImage}
    />
    <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    <section id="projekty" style={{ padding: "8rem 0", background: "#080808", position: "relative", overflow: "hidden" }}>
      <div className="watermark-text" style={{ top: "10%", right: "-5%" }}>
        PROJEKTY
      </div>

      <div className="container">
        {/* Header */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "end", marginBottom: "5rem" }} className="grid-cols-1 lg:grid-cols-2">
          <div className="reveal-left">
            <p className="section-label" style={{ marginBottom: "1.5rem" }}>{t.projectsSection.tag}</p>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(2.5rem, 4vw, 4.5rem)",
                fontWeight: 600,
                lineHeight: 1.1,
                color: "#F0EBE0",
              }}
            >
              {t.projectsSection.title}
              <br />
              <span
                style={{
                  fontStyle: "italic",
                  fontWeight: 400,
                  background: "linear-gradient(135deg, #C9A96E 0%, #E8C97A 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {t.projectsSection.titleItalic}
              </span>
            </h2>
          </div>
          <div className="reveal-right">
            <div style={{ width: "60px", height: "1px", background: "linear-gradient(90deg, #C9A96E, transparent)", marginBottom: "1.5rem" }} />
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "1rem",
                fontWeight: 400,
                lineHeight: 2.0,
                color: "rgba(240, 235, 224, 0.82)",
              }}
            >
              {t.projectsSection.desc}
            </p>
          </div>
        </div>

        {/* Gallery grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "1rem",
          }}
          className="grid-cols-2 lg:grid-cols-4"
        >
          {GALLERY_IMGS.map((item, i) => (
            <div
              key={i}
              className="reveal img-luxury"
              onClick={() => i === 0 ? setActiveProject(PROJECTS[0]) : openLightbox(i)}
              style={{
                transitionDelay: `${i * 0.1}s`,
                aspectRatio: i === 0 ? "1/1.4" : "1/1",
                gridRow: i === 0 ? "span 1" : "auto",
                position: "relative",
                overflow: "hidden",
                cursor: "pointer",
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
                  filter: "brightness(0.85)",
                }}
              />
              {/* Badge */}
              {item.badge && (
                <div
                  style={{
                    position: "absolute",
                    top: "0.75rem",
                    left: "0.75rem",
                    background: item.badge === "Realizacja"
                      ? "linear-gradient(135deg, #C9A96E 0%, #E8C97A 100%)"
                      : "rgba(8,8,8,0.75)",
                    color: item.badge === "Realizacja" ? "#080808" : "rgba(201,169,110,0.9)",
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "0.55rem",
                    fontWeight: 600,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    padding: "0.3rem 0.7rem",
                    backdropFilter: "blur(8px)",
                    border: item.badge === "Realizacja" ? "none" : "1px solid rgba(201,169,110,0.3)",
                  }}
                >
                  {item.badge}
                </div>
              )}
              {/* Label for realizacja */}
              {item.label && (
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: "linear-gradient(to top, rgba(8,8,8,0.9) 0%, transparent 100%)",
                    padding: "2rem 1rem 0.9rem",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: "0.6rem",
                      fontWeight: 500,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "rgba(240,235,224,0.85)",
                      margin: 0,
                    }}
                  >
                    {item.label}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Post-gallery CTA */}
        <div
          className="reveal"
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
              marginBottom: "1rem",
              lineHeight: 1.2,
            }}
          >
            {t.projectsSection.ctaTitle}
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
            {t.projectsSection.ctaSubtitle}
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
            {t.projectsSection.ctaDesc}
          </p>
          <a href="#kontakt" className="btn-luxury-filled" onClick={() => { trackCtaClick(t.projectsSection.ctaBtn, "cta-section"); trackScrollToContact(); }}>
            {t.projectsSection.ctaBtn}
          </a>
        </div>
       </div>
    </section>
    </>
  );
}
// Partners Section
function PartnersSection() {
  const { t } = useLanguage();
  return (
    <section
      style={{
        padding: "8rem 0",
        background: "#0A0A0A",
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid rgba(201, 169, 110, 0.1)",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "6rem",
            alignItems: "center",
          }}
          className="grid-cols-1 lg:grid-cols-2"
        >
          {/* Left content */}
          <div className="reveal-left">
            <p className="section-label" style={{ marginBottom: "1.5rem" }}>{t.partners.tag}</p>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(2rem, 3.5vw, 3.5rem)",
                fontWeight: 600,
                lineHeight: 1.1,
                color: "#F0EBE0",
                marginBottom: "0.5rem",
              }}
            >
              {t.partners.title1}
            </h2>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(2rem, 3.5vw, 3.5rem)",
                fontWeight: 400,
                fontStyle: "italic",
                lineHeight: 1.1,
                marginBottom: "2rem",
                background: "linear-gradient(135deg, #C9A96E 0%, #E8C97A 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {t.partners.title2}
            </h2>

            <div style={{ width: "60px", height: "1px", background: "linear-gradient(90deg, #C9A96E, transparent)", marginBottom: "2rem" }} />

            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "1rem",
                fontWeight: 400,
                lineHeight: 2.0,
                color: "rgba(240, 235, 224, 0.82)",
                marginBottom: "3rem",
              }}
            >
              {t.partners.body}
            </p>

            {/* Features */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {t.partners.points.map((feature) => (
                <div key={feature} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div
                    style={{
                      width: "20px",
                      height: "1px",
                      background: "#C9A96E",
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: "0.95rem",
                      fontWeight: 400,
                      color: "rgba(240, 235, 224, 0.85)",
                    }}
                  >
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Nobilia link */}
            <div style={{ marginTop: "2.5rem" }}>
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(201,169,110,0.6)", marginBottom: "1rem" }}>
                Nasz partner
              </p>
              <a
                href="https://www.nobilia.de/pl/"
                target="_blank"
                rel="noopener noreferrer"
                title="Nobilia — największa fabryka mebli kuchennych w Europie"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "0.85rem 2rem",
                  border: "1px solid rgba(201,169,110,0.3)",
                  background: "rgba(201,169,110,0.05)",
                  textDecoration: "none",
                  transition: "all 0.3s ease",
                  gap: "0.75rem",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "rgba(201,169,110,0.7)";
                  el.style.background = "rgba(201,169,110,0.1)";
                  el.style.transform = "translateY(-2px)";
                  el.style.boxShadow = "0 8px 30px rgba(201,169,110,0.15)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "rgba(201,169,110,0.3)";
                  el.style.background = "rgba(201,169,110,0.05)";
                  el.style.transform = "translateY(0)";
                  el.style.boxShadow = "none";
                }}
              >
                <span style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "0.65rem",
                  fontWeight: 600,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "#C9A96E",
                }}>
                  Oficjalna strona producenta
                </span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(201,169,110,0.6)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right: Image */}
          <div className="reveal-right img-luxury" style={{ position: "relative" }}>
            <img
              src={CLASSIC_IMG}
              alt="Kuchnie klasyczne na wymiar Warszawa — meble Nobilia, niemiecka jakość"
              style={{
                width: "100%",
                height: "550px",
                objectFit: "cover",
                display: "block",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: "-20px",
                left: "-20px",
                width: "50%",
                height: "50%",
                border: "1px solid rgba(201, 169, 110, 0.2)",
                zIndex: -1,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// Market Banner
function MarketBanner() {
  const { t } = useLanguage();
  return (
    <div
      style={{
        position: "relative",
        padding: "5rem 0",
        background: "#0D0D0D",
        borderTop: "1px solid rgba(201, 169, 110, 0.1)",
        borderBottom: "1px solid rgba(201, 169, 110, 0.1)",
        overflow: "hidden",
      }}
    >
      <div className="watermark-text" style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)", color: "rgba(201, 169, 110, 0.03)" }}>
        RYNEK
      </div>
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center" }}>
          <p className="section-label" style={{ marginBottom: "1.5rem" }}>{t.market.tag}</p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.5rem, 5vw, 5rem)",
              fontWeight: 600,
              color: "#F0EBE0",
              lineHeight: 1.1,
              marginBottom: "1.5rem",
            }}
          >
            {t.market.title}
          </h2>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.1rem",
              fontWeight: 400,
              fontStyle: "italic",
              color: "rgba(240, 235, 224, 0.78)",
              maxWidth: "550px",
              margin: "0 auto",
            }}
          >
            {t.market.subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}

// Offer Section
function OfferSection() {
  const { t } = useLanguage();
  const offers = [
    {
      number: "01",
      title: t.offer.items[0].title,
      subtitle: t.offer.items[0].tag,
      description: t.offer.items[0].body,
      image: MODERN_IMG,
    },
    {
      number: "02",
      title: t.offer.items[1].title,
      subtitle: t.offer.items[1].tag,
      description: t.offer.items[1].body,
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/market-kitchen-styled_add6a083.webp",
    },
  ];

  return (
    <section id="oferta" style={{ padding: "8rem 0", background: "#080808", position: "relative", overflow: "hidden" }}>
      <div className="watermark-text" style={{ top: "5%", left: "-3%" }}>OFERTA</div>

      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "5rem" }} className="reveal">
          <p className="section-label" style={{ marginBottom: "1.5rem" }}>{t.offer.tag}</p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.5rem, 4vw, 4.5rem)",
              fontWeight: 600,
              color: "#F0EBE0",
              lineHeight: 1.1,
            }}
          >
            {t.offer.title}
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "6rem" }}>
          {offers.map((offer, i) => (
            <div
              key={offer.number}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))",
                gap: "clamp(2rem, 4vw, 5rem)",
                alignItems: "center",
                direction: i % 2 === 1 ? "rtl" : "ltr",
            }}
            >
              {/* Image */}
              <div
                className={i % 2 === 0 ? "reveal-left" : "reveal-right"}
                style={{ direction: "ltr" }}
              >
                <div className="img-luxury" style={{ position: "relative" }}>
                  <img
                    src={offer.image}
                    alt={offer.title}
                    style={{
                      width: "100%",
                      height: "480px",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                  {/* Number overlay */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "1.5rem",
                      right: "1.5rem",
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "5rem",
                      fontWeight: 700,
                      color: "rgba(201, 169, 110, 0.2)",
                      lineHeight: 1,
                    }}
                  >
                    {offer.number}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div
                className={i % 2 === 0 ? "reveal-right" : "reveal-left"}
                style={{ direction: "ltr" }}
              >
                <p className="section-label" style={{ marginBottom: "1rem" }}>{offer.subtitle}</p>
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "clamp(2rem, 3vw, 3rem)",
                    fontWeight: 600,
                    color: "#F0EBE0",
                    marginBottom: "2rem",
                    lineHeight: 1.1,
                  }}
                >
                  {offer.title}
                </h3>
                <div style={{ width: "60px", height: "1px", background: "linear-gradient(90deg, #C9A96E, transparent)", marginBottom: "2rem" }} />
                <p
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "1rem",
                    fontWeight: 400,
                    lineHeight: 2.0,
                    color: "rgba(240, 235, 224, 0.82)",
                    marginBottom: "2.5rem",
                  }}
                >
                  {offer.description}
                </p>
                <a href="#kontakt" className="btn-luxury">
                  {t.offer.items[i]?.cta ?? t.offer.items[0].cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Kitchen Types Section
function KitchenTypesSection() {
  const { t } = useLanguage();
  const types = [
    {
      title: t.kitchens.items[0].title,
      description: t.kitchens.items[0].desc,
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/style-nowoczesne2-styled_5598983d.webp",
    },
    {
      title: t.kitchens.items[1].title,
      description: t.kitchens.items[1].desc,
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/style-klasyczne-styled_04bb83f9.webp",
    },
  ];

  return (
    <section
      id="kuchnie"
      style={{
        padding: "8rem 0",
        background: "#0A0A0A",
        borderTop: "1px solid rgba(201, 169, 110, 0.1)",
      }}
    >
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "5rem" }} className="reveal">
          <p className="section-label" style={{ marginBottom: "1.5rem" }}>{t.kitchens.tag}</p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.5rem, 4vw, 4.5rem)",
              fontWeight: 600,
              color: "#F0EBE0",
            }}
          >
            {t.kitchens.title}
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
          }}
          className="grid-cols-1 lg:grid-cols-2"
        >
          {types.map((type, i) => (
            <div
              key={`kitchen-${i}`}
              className={`reveal card-luxury ${i % 2 === 0 ? "reveal-left" : "reveal-right"}`}
              style={{
                transitionDelay: `${i * 0.15}s`,
                overflow: "hidden",
              }}
            >
              <div className="img-luxury">
                <img
                  src={type.image}
                  alt={type.title}
                  style={{
                    width: "100%",
                    height: "400px",
                    objectFit: "cover",
                    display: "block",
                    filter: "brightness(0.8)",
                  }}
                />
              </div>
              <div style={{ padding: "2.5rem" }}>
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "2rem",
                    fontWeight: 600,
                    color: "#F0EBE0",
                    marginBottom: "1rem",
                  }}
                >
                  {type.title}
                </h3>
                <div style={{ width: "40px", height: "1px", background: "#C9A96E", marginBottom: "1rem" }} />
                <p
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "1rem",
                    fontWeight: 400,
                    lineHeight: 1.8,
                    color: "rgba(240, 235, 224, 0.78)",
                    marginBottom: "2rem",
                  }}
                >
                  {type.description}
                </p>
                <a href="#kontakt" className="btn-luxury" style={{ fontSize: "0.6rem", padding: "0.7rem 1.5rem" }}>
                  {t.kitchens.items[i]?.cta ?? t.kitchens.items[0].cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Contact Section
const FORMSPREE_URL = "https://formspree.io/f/maqaelov";

function ContactSection() {
  const { t } = useLanguage();
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [sendError, setSendError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setIsPending(true);
    setSendError("");
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Accept": "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: phone.trim(),
          message: message.trim() || "(brak wiadomości)",
        }),
      });
      if (res.ok) {
        setSubmitted(true);
        // GA4 — zdarzenie konwersji: wysłanie formularza kontaktowego
        trackLeadGenerated();
      } else {
        const data = await res.json().catch(() => ({}));
        const errMsg = (data?.errors as { message: string }[] | undefined)?.[0]?.message || "error";
        setSendError(`${t.contact.formErrorPrefix}${errMsg}${t.contact.formErrorSuffix}`);
      }
    } catch {
      setSendError(t.contact.formErrorNetwork);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <section
      id="kontakt"
      style={{
        padding: "8rem 0",
        background: "#080808",
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid rgba(201, 169, 110, 0.1)",
      }}
    >
      <div className="watermark-text" style={{ top: "50%", right: "-3%", transform: "translateY(-50%)" }}>
        KONTAKT
      </div>

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "6rem",
            alignItems: "center",
          }}
          className="grid-cols-1 lg:grid-cols-2"
        >
          {/* Left: Contact info */}
          <div className="reveal-left">
            <p className="section-label" style={{ marginBottom: "1.5rem" }}>{t.contact.tag}</p>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(2.5rem, 4vw, 4.5rem)",
                fontWeight: 600,
                lineHeight: 1.1,
                color: "#F0EBE0",
                marginBottom: "0.5rem",
              }}
            >
              {t.contact.title1}
            </h2>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(2.5rem, 4vw, 4.5rem)",
                fontWeight: 400,
                fontStyle: "italic",
                lineHeight: 1.1,
                marginBottom: "2rem",
                background: "linear-gradient(135deg, #C9A96E 0%, #E8C97A 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {t.contact.title2}
            </h2>

            <div style={{ width: "60px", height: "1px", background: "linear-gradient(90deg, #C9A96E, transparent)", marginBottom: "2rem" }} />

            <div style={{ marginBottom: "3rem" }}>
              {t.contact.body.split("\n\n").map((para, i) => (
                <p
                  key={i}
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "0.92rem",
                    fontWeight: 400,
                    lineHeight: 1.9,
                    color: "rgba(240, 235, 224, 0.82)",
                    marginBottom: "1rem",
                  }}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Contact details */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <a
                href="tel:728502812"
                onClick={() => trackPhoneClick("728502812")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  color: "#F0EBE0",
                  textDecoration: "none",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A96E")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#F0EBE0")}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    border: "1px solid rgba(201, 169, 110, 0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Phone size={16} style={{ color: "#C9A96E" }} />
                </div>
                <div>
                  <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(240, 235, 224, 0.72)", marginBottom: "2px" }}>
                    {t.contact.phone}
                  </div>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.25rem", fontWeight: 500 }}>
                    728 502 812
                  </div>
                </div>
              </a>

              <a
                href="mailto:studio@mattkuchnie.com.pl"
                onClick={() => trackEmailClick("studio@mattkuchnie.com.pl")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  color: "#F0EBE0",
                  textDecoration: "none",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A96E")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#F0EBE0")}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    border: "1px solid rgba(201, 169, 110, 0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Mail size={16} style={{ color: "#C9A96E" }} />
                </div>
                <div>
                  <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(240, 235, 224, 0.72)", marginBottom: "2px" }}>
                    {t.contact.email}
                  </div>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.25rem", fontWeight: 500 }}>
                    studio@mattkuchnie.com.pl
                  </div>
                </div>
              </a>

              {/* Social */}
              <div style={{ display: "flex", gap: "1rem", marginTop: "0.5rem" }}>
                <a
                  href="https://www.instagram.com/matt_kuchnie/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackSocialClick("instagram")}
                  style={{
                    width: "40px",
                    height: "40px",
                    border: "1px solid rgba(201, 169, 110, 0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(240, 235, 224, 0.78)",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#C9A96E";
                    e.currentTarget.style.borderColor = "#C9A96E";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "rgba(240, 235, 224, 0.80)";
                    e.currentTarget.style.borderColor = "rgba(201, 169, 110, 0.3)";
                  }}
                >
                  <Instagram size={16} />
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=100090304300220"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackSocialClick("facebook")}
                  style={{
                    width: "40px",
                    height: "40px",
                    border: "1px solid rgba(201, 169, 110, 0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(240, 235, 224, 0.78)",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#C9A96E";
                    e.currentTarget.style.borderColor = "#C9A96E";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "rgba(240, 235, 224, 0.80)";
                    e.currentTarget.style.borderColor = "rgba(201, 169, 110, 0.3)";
                  }}
                >
                  <Facebook size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="reveal-right">
            <div
              style={{
                background: "#0F0F0F",
                border: "1px solid rgba(201, 169, 110, 0.15)",
                padding: "3rem",
              }}
            >
              {!submitted ? (
                <>
                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "1.75rem",
                      fontWeight: 600,
                      color: "#F0EBE0",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {t.contact.formTitle}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: "0.95rem",
                      fontWeight: 400,
                      color: "rgba(240, 235, 224, 0.75)",
                      marginBottom: "2.5rem",
                      lineHeight: 2.0,
                    }}
                  >
                    {t.contact.formDesc}
                  </p>
                  <form onSubmit={handleSubmit}>
                    {/* Phone field */}
                    <div style={{ marginBottom: "1.75rem" }}>
                      <label
                        style={{
                          display: "block",
                          fontFamily: "'Montserrat', sans-serif",
                          fontSize: "0.6rem",
                          fontWeight: 500,
                          letterSpacing: "0.2em",
                          textTransform: "uppercase",
                          color: "rgba(240, 235, 224, 0.75)",
                          marginBottom: "0.75rem",
                        }}
                      >
                        {t.contact.formLabel}
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.contact.formPlaceholder}
                        required
                        style={{
                          width: "100%",
                          background: "transparent",
                          border: "none",
                          borderBottom: "1px solid rgba(201, 169, 110, 0.3)",
                          padding: "0.75rem 0",
                          fontFamily: "'Montserrat', sans-serif",
                          fontSize: "1rem",
                          fontWeight: 400,
                          color: "#F0EBE0",
                          outline: "none",
                          transition: "border-color 0.3s ease",
                        }}
                        onFocus={(e) => (e.currentTarget.style.borderBottomColor = "#C9A96E")}
                        onBlur={(e) => (e.currentTarget.style.borderBottomColor = "rgba(201, 169, 110, 0.3)")}
                      />
                    </div>
                    {/* Message field */}
                    <div style={{ marginBottom: "2rem" }}>
                      <label
                        style={{
                          display: "block",
                          fontFamily: "'Montserrat', sans-serif",
                          fontSize: "0.6rem",
                          fontWeight: 500,
                          letterSpacing: "0.2em",
                          textTransform: "uppercase",
                          color: "rgba(240, 235, 224, 0.75)",
                          marginBottom: "0.75rem",
                        }}
                      >
                        {t.contact.formMessageLabel}
                      </label>
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={t.contact.formMessagePlaceholder}
                        rows={4}
                        style={{
                          width: "100%",
                          background: "transparent",
                          border: "none",
                          borderBottom: "1px solid rgba(201, 169, 110, 0.3)",
                          padding: "0.75rem 0",
                          fontFamily: "'Montserrat', sans-serif",
                          fontSize: "1rem",
                          fontWeight: 400,
                          color: "#F0EBE0",
                          outline: "none",
                          resize: "none",
                          transition: "border-color 0.3s ease",
                          lineHeight: 2.0,
                        }}
                        onFocus={(e) => (e.currentTarget.style.borderBottomColor = "#C9A96E")}
                        onBlur={(e) => (e.currentTarget.style.borderBottomColor = "rgba(201, 169, 110, 0.3)")}
                      />
                    </div>
                    <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "0.9rem", color: "rgba(240,235,224,0.65)", marginBottom: "1.25rem", letterSpacing: "0.03em" }}>
                      {t.contact.formNote}
                    </p>
                    {sendError && (
                      <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "0.95rem", color: "#e07070", marginBottom: "1rem", lineHeight: 1.7 }}>
                        {sendError}
                      </p>
                    )}
                    <button
                      type="submit"
                      className="btn-luxury-filled"
                      style={{ width: "100%", opacity: isPending ? 0.7 : 1, cursor: isPending ? "not-allowed" : "pointer" }}
                      disabled={isPending}
                    >
                      {isPending ? t.contact.formSending : t.contact.formSubmit}
                    </button>
                  </form>
                </>
              ) : (
                <div style={{ textAlign: "center", padding: "2rem 0" }}>
                  <div
                    style={{
                      width: "64px",
                      height: "64px",
                      border: "1px solid #C9A96E",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 1.5rem",
                      background: "rgba(201,169,110,0.06)",
                    }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "1.75rem",
                      fontWeight: 600,
                      color: "#F0EBE0",
                      marginBottom: "1rem",
                    }}
                  >
                    {t.contact.formSuccess}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: "1rem",
                      fontWeight: 400,
                      color: "rgba(240, 235, 224, 0.78)",
                      lineHeight: 2.0,
                    }}
                  >
                    {t.contact.formSuccessDesc}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  const { t } = useLanguage();
  return (
    <footer
      style={{
        background: "#050505",
        borderTop: "1px solid rgba(201, 169, 110, 0.15)",
        padding: "4rem 0 2rem",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
            gap: "clamp(2rem, 4vw, 4rem)",
            marginBottom: "4rem",
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.85rem" }}>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/logo-matt-v2-NswwdUvbLWuxEdzg8TKADw.webp"
                alt="Matt Kuchnie — meble kuchenne na wymiar Warszawa, logo"
                style={{ height: "72px", width: "auto" }}
              />
              <div style={{ display: "flex", flexDirection: "column", lineHeight: 1, alignItems: "center" }}>
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", fontWeight: 700, letterSpacing: "0.12em", color: "#F0EBE0" }}>MATT</span>
                <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "0.55rem", fontWeight: 500, letterSpacing: "0.45em", color: "#C9A96E", textTransform: "uppercase", marginTop: "3px", textAlign: "center" }}>KUCHNIE</span>
              </div>
            </div>
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "0.95rem",
                fontWeight: 400,
                lineHeight: 1.8,
                color: "rgba(240, 235, 224, 0.72)",
              }}
            >
              {t.footer.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "0.6rem",
                fontWeight: 500,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "#C9A96E",
                marginBottom: "1.5rem",
              }}
            >
              {t.footer.navTitle}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {[
                { label: t.nav.about, href: "#o-nas" },
                { label: t.nav.offer, href: "#oferta" },
                { label: t.nav.kitchens, href: "#kuchnie" },
                { label: t.nav.projects, href: "#projekty" },
                { label: t.inspirations.title, href: "#inspiracje" },
                { label: t.nav.contact, href: "#kontakt" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "1rem",
                    fontWeight: 400,
                    color: "rgba(240, 235, 224, 0.82)",
                    textDecoration: "none",
                    transition: "color 0.3s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A96E")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(240, 235, 224, 0.82)")}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "0.6rem",
                fontWeight: 500,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "#C9A96E",
                marginBottom: "1.5rem",
              }}
            >
              {t.footer.contactTitle}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <a
                href="tel:728502812"
                style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "1rem",
                    fontWeight: 400,
                    color: "rgba(240, 235, 224, 0.82)",
                    textDecoration: "none",
                    transition: "color 0.3s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A96E")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(240, 235, 224, 0.82)")}
                >
                728 502 812
              </a>
              <a
                href="mailto:studio@mattkuchnie.com.pl"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "1rem",
                  fontWeight: 400,
                  color: "rgba(240, 235, 224, 0.82)",
                  textDecoration: "none",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A96E")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(240, 235, 224, 0.82)")}
              >
                studio@mattkuchnie.com.pl
              </a>
              <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
                <a
                  href="https://www.instagram.com/matt_kuchnie/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "rgba(240, 235, 224, 0.72)", transition: "color 0.3s ease" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A96E")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(240, 235, 224, 0.72)")}
                >
                  <Instagram size={16} />
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=100090304300220"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "rgba(240, 235, 224, 0.72)", transition: "color 0.3s ease" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A96E")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(240, 235, 224, 0.72)")}
                >
                  <Facebook size={16} />
                </a>
                {/* Facebook Share button */}
                <button
                  onClick={() => {
                    const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent("https://mattkuchnie.com.pl")}`;
                    window.open(shareUrl, "facebook-share", "width=580,height=400,toolbar=0,menubar=0,location=0");
                  }}
                  title="Udostępnij na Facebooku"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.35rem",
                    background: "none",
                    border: "1px solid rgba(201, 169, 110, 0.25)",
                    padding: "0.3rem 0.65rem",
                    cursor: "pointer",
                    color: "rgba(240, 235, 224, 0.72)",
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "0.55rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#C9A96E";
                    e.currentTarget.style.borderColor = "rgba(201, 169, 110, 0.6)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "rgba(240, 235, 224, 0.72)";
                    e.currentTarget.style.borderColor = "rgba(201, 169, 110, 0.25)";
                  }}
                >
                  <Share2 size={12} />
                  Udostępnij
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(201, 169, 110, 0.08)",
            paddingTop: "2rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "0.8rem",
              fontWeight: 400,
              color: "rgba(240, 235, 224, 0.65)",
              letterSpacing: "0.05em",
            }}
          >
            {t.footer.rights}
          </p>
          <a
            href="https://mattkuchnie.com.pl"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "0.65rem",
              fontWeight: 400,
              color: "rgba(201, 169, 110, 0.4)",
              textDecoration: "none",
              letterSpacing: "0.05em",
            }}
          >
            mattkuchnie.com.pl
          </a>
        </div>
      </div>
    </footer>
  );
}

// Main Home component
export default function Home() {
  useScrollReveal();

  return (
    <div style={{ background: "#080808", minHeight: "100vh" }}>
      <StickyCTABar />
      <Navigation />
      <HeroSection />
      <StatsBar />
      <AboutSection />
      <ProcessSection />
      <QualityBanner />
      <GallerySection />
      <InspirationSection />
      <TestimonialsSection />
      <FAQSection />
      <BrandsSection />
      <PartnersSection />
      <MarketBanner />
      <OfferSection />
      <KitchenTypesSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
