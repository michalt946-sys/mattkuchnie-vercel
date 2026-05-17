/**
 * StickyCTABar — Przyklejony pasek CTA na dole ekranu
 * Design: Złoty Atelier — głęboka czerń z złotymi akcentami
 * Pojawia się po przewinięciu 300px od góry strony
 * Znika gdy użytkownik jest w sekcji kontaktu (stopka)
 * Zawiera: numer telefonu + przycisk "Zapytaj o projekt"
 * Animacja: slide-up przy pojawieniu, slide-down przy chowaniu
 */

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

export default function StickyCTABar() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (dismissed) return;

      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // Show after scrolling 300px
      const shouldShow = scrollY > 300;

      // Hide when near the bottom (contact section / footer)
      const nearBottom = scrollY + windowHeight > docHeight - 200;

      setVisible(shouldShow && !nearBottom);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [dismissed]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 9000,
            background: "linear-gradient(90deg, #0a0a0a 0%, #111 100%)",
            borderTop: "1px solid rgba(201,169,110,0.3)",
            boxShadow: "0 -8px 40px rgba(0,0,0,0.6), 0 -1px 0 rgba(201,169,110,0.1)",
          }}
        >
          {/* Thin gold top accent line */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              top: 0,
              left: "5%",
              right: "5%",
              height: "1px",
              background:
                "linear-gradient(90deg, transparent, rgba(201,169,110,0.6), transparent)",
            }}
          />

          <div
            className="container"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
              padding: "0.85rem 1rem",
              flexWrap: "wrap",
            }}
          >
            {/* Left: brand + tagline */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1.2rem",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: "1px",
                  height: "2rem",
                  background: "rgba(201,169,110,0.3)",
                  flexShrink: 0,
                }}
                className="hidden sm:block"
              />
              <div className="hidden sm:block">
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    color: "#F5F0E8",
                    margin: 0,
                    lineHeight: 1.2,
                  }}
                >
                  {t.sticky.label}
                </p>
                <p
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "0.6rem",
                    letterSpacing: "0.12em",
                    color: "rgba(245,240,232,0.4)",
                    margin: 0,
                    textTransform: "uppercase",
                  }}
                >
                  {t.sticky.hours}
                </p>
              </div>
            </div>

            {/* Center: phone */}
            <a
              href="tel:728502812"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                textDecoration: "none",
                flexShrink: 0,
              }}
            >
              {/* Phone icon */}
              <div
                style={{
                  width: "2rem",
                  height: "2rem",
                  borderRadius: "50%",
                  border: "1px solid rgba(201,169,110,0.4)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  background: "rgba(201,169,110,0.06)",
                }}
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C9A96E"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.61 4.9 2 2 0 0 1 3.58 2.72h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.35a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.25rem",
                    fontWeight: 600,
                    color: "#C9A96E",
                    margin: 0,
                    lineHeight: 1,
                    letterSpacing: "0.02em",
                  }}
                >
                  728 502 812
                </p>
                <p
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "0.55rem",
                    letterSpacing: "0.15em",
                    color: "rgba(245,240,232,0.35)",
                    margin: 0,
                    textTransform: "uppercase",
                  }}
                >
                  Pon–Sob, 9:00–18:00
                </p>
              </div>
            </a>

            {/* Right: CTA button + dismiss */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                flexShrink: 0,
              }}
            >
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
                  padding: "0.7rem 1.6rem",
                  background: "linear-gradient(135deg, #C9A96E 0%, #E8D5A3 100%)",
                  transition: "all 0.3s ease",
                  whiteSpace: "nowrap",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.background = "linear-gradient(135deg, #E8D5A3 0%, #C9A96E 100%)";
                  el.style.transform = "translateY(-1px)";
                  el.style.boxShadow = "0 4px 20px rgba(201,169,110,0.35)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.background = "linear-gradient(135deg, #C9A96E 0%, #E8D5A3 100%)";
                  el.style.transform = "translateY(0)";
                  el.style.boxShadow = "none";
                }}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                {t.sticky.cta}
              </a>

              {/* Dismiss button */}
              <button
                onClick={() => {
                  setDismissed(true);
                  setVisible(false);
                }}
                aria-label="Zamknij pasek"
                style={{
                  background: "none",
                  border: "1px solid rgba(201,169,110,0.2)",
                  color: "rgba(245,240,232,0.3)",
                  width: "1.8rem",
                  height: "1.8rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  flexShrink: 0,
                  transition: "all 0.2s ease",
                  padding: 0,
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLButtonElement;
                  el.style.borderColor = "rgba(201,169,110,0.5)";
                  el.style.color = "rgba(245,240,232,0.6)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLButtonElement;
                  el.style.borderColor = "rgba(201,169,110,0.2)";
                  el.style.color = "rgba(245,240,232,0.3)";
                }}
              >
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
