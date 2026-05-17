/**
 * PageLoader — Animacja ładowania strony (intro screen)
 * Design: Złoty Atelier — czarne tło, logotyp MATT, złota linia, fade-out
 * Sekwencja:
 *   0.0s — czarne tło pojawia się natychmiast
 *   0.3s — litery M A T T wchodzą jedna po drugiej (stagger)
 *   1.2s — podpis "KUCHNIE" fade-in
 *   1.6s — złota linia rysuje się od lewej do prawej
 *   2.4s — krótka pauza
 *   2.7s — całość fade-out + slide-up
 *   3.1s — komponent odmontowywany, strona widoczna
 */

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PageLoaderProps {
  onComplete: () => void;
}

const LETTERS = ["M", "A", "T", "T"];

export default function PageLoader({ onComplete }: PageLoaderProps) {
  const [phase, setPhase] = useState<"visible" | "exit">("visible");

  useEffect(() => {
    // Start exit animation after 2.5s
    const exitTimer = setTimeout(() => setPhase("exit"), 2500);
    // Notify parent after full exit (2.5s + 600ms exit duration)
    const doneTimer = setTimeout(() => onComplete(), 3100);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase === "visible" && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: "-4%",
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            background: "#080808",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "0",
          }}
        >
          {/* Grain texture on loader too */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.04,
              mixBlendMode: "overlay",
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
              backgroundRepeat: "repeat",
              backgroundSize: "128px 128px",
              pointerEvents: "none",
            }}
          />

          {/* Decorative corner marks */}
          {[
            { top: "2rem", left: "2rem" },
            { top: "2rem", right: "2rem" },
            { bottom: "2rem", left: "2rem" },
            { bottom: "2rem", right: "2rem" },
          ].map((pos, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 0.25, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.08, duration: 0.5 }}
              style={{
                position: "absolute",
                ...pos,
                width: "20px",
                height: "20px",
                borderTop: i < 2 ? "1px solid rgba(201,169,110,0.5)" : "none",
                borderBottom: i >= 2 ? "1px solid rgba(201,169,110,0.5)" : "none",
                borderLeft: i % 2 === 0 ? "1px solid rgba(201,169,110,0.5)" : "none",
                borderRight: i % 2 === 1 ? "1px solid rgba(201,169,110,0.5)" : "none",
              }}
            />
          ))}

          {/* Main logo group */}
          <div style={{ position: "relative", textAlign: "center" }}>
            {/* MATT letters — staggered entrance */}
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "center",
                gap: "0.05em",
                overflow: "hidden",
              }}
            >
              {LETTERS.map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    delay: 0.25 + i * 0.12,
                    duration: 0.7,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  style={{
                    display: "inline-block",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "clamp(4rem, 12vw, 9rem)",
                    fontWeight: 600,
                    letterSpacing: "0.18em",
                    color: "#F0EBE0",
                    lineHeight: 1,
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* KUCHNIE subtitle */}
            <motion.div
              initial={{ opacity: 0, letterSpacing: "0.55em" }}
              animate={{ opacity: 1, letterSpacing: "0.45em" }}
              transition={{ delay: 1.1, duration: 0.8, ease: "easeOut" }}
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "clamp(1.4rem, 3.5vw, 2.2rem)",
                fontWeight: 300,
                letterSpacing: "0.45em",
                color: "#C9A96E",
                textTransform: "uppercase",
                marginTop: "0.4rem",
                textAlign: "center",
              }}
            >
              KUCHNIE
            </motion.div>

            {/* Gold line — draws from center outward */}
            <div
              style={{
                position: "relative",
                height: "1px",
                marginTop: "2rem",
                overflow: "hidden",
                width: "clamp(120px, 20vw, 220px)",
                margin: "2rem auto 0",
              }}
            >
              {/* Left half */}
              <motion.div
                initial={{ scaleX: 0, originX: 1 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.55, duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "50%",
                  height: "100%",
                  background: "linear-gradient(90deg, transparent, #C9A96E)",
                  transformOrigin: "right",
                }}
              />
              {/* Right half */}
              <motion.div
                initial={{ scaleX: 0, originX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.55, duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: "50%",
                  height: "100%",
                  background: "linear-gradient(90deg, #C9A96E, transparent)",
                  transformOrigin: "left",
                }}
              />
              {/* Center glow dot */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.55, duration: 0.3 }}
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "4px",
                  height: "4px",
                  borderRadius: "50%",
                  background: "#C9A96E",
                  boxShadow: "0 0 8px 3px rgba(201,169,110,0.6)",
                }}
              />
            </div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.0, duration: 0.5, ease: "easeOut" }}
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "clamp(0.5rem, 1.2vw, 0.6rem)",
                fontWeight: 300,
                letterSpacing: "0.25em",
                color: "rgba(240,235,224,0.3)",
                textTransform: "uppercase",
                marginTop: "1.5rem",
                textAlign: "center",
              }}
            >
              Indywidualnie projektowane kuchnie na wymiar · od 2008
            </motion.p>
          </div>

          {/* Progress bar at bottom */}
          <motion.div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              height: "2px",
              background: "linear-gradient(90deg, transparent, #C9A96E 50%, transparent)",
              transformOrigin: "left",
            }}
            initial={{ scaleX: 0, width: "100%" }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.1, duration: 2.3, ease: "easeInOut" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
