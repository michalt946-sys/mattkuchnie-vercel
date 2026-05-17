/**
 * ProcessSection — Sekcja procesu realizacji
 * Design: Złoty Atelier — ciemne tło, złote akcenty, Cormorant Garamond
 * Wizualna oś czasu z 5 etapami współpracy
 * Layout: pozioma oś na desktop (md+), pionowa na mobile (< md)
 * Animacje: etapy pojawiają się sekwencyjnie przy scroll
 */

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

interface Step {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
}

const STEP_ICONS: React.ReactNode[] = [
  (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  ),
  (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  ),
  (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  ),
  (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  ),
  (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
];

// STEPS built dynamically from translations
const _STEPS_PLACEHOLDER: Step[] = [
  {
    number: "01",
    title: "Bezpłatna konsultacja",
    subtitle: "Poznajemy Twoje potrzeby",
    description:
      "Spotykamy się w naszym studio lub przeprowadzamy konsultację online. Omawiamy wizję, styl, funkcjonalność i budżet. Każda rozmowa jest bezpłatna i niezobowiązująca.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Projekt i wizualizacja",
    subtitle: "Twoja kuchnia w 3D",
    description:
      "Nasi projektanci tworzą szczegółowy projekt 3D z pełną wizualizacją. Wspólnie dopracowujemy każdy detal — układ, kolory, materiały i oświetlenie.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Wycena i umowa",
    subtitle: "Transparentne warunki",
    description:
      "Przygotowujemy szczegółową, transparentną wycenę bez ukrytych kosztów. Po akceptacji podpisujemy umowę z precyzyjnym harmonogramem realizacji.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Produkcja",
    subtitle: "Niemiecka precyzja",
    description:
      "Meble produkowane są w certyfikowanych fabrykach z najwyższej jakości materiałów. Każdy element przechodzi rygorystyczną kontrolę jakości przed wysyłką.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    number: "05",
    title: "Montaż i odbiór",
    subtitle: "Gotowa kuchnia marzeń",
    description:
      "Nasz doświadczony zespół montażowy instaluje meble w ustalonym terminie. Po zakończeniu przeprowadzamy wspólny odbiór i udzielamy pełnej gwarancji.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
  },
];

/* ─── Desktop step card (horizontal layout) ─── */
function StepCardDesktop({ step, index, total }: { step: Step; index: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState(false);
  const isLast = index === total - 1;

  return (
    <div
      ref={ref}
      style={{
        position: "relative",
        flex: "1 1 0",
        minWidth: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Connecting line (not on last item) */}
      {!isLast && (
        <div
          style={{
            position: "absolute",
            top: "2.5rem",
            left: "calc(50% + 2.5rem)",
            right: "calc(-50% + 2.5rem)",
            height: "1px",
            overflow: "hidden",
            zIndex: 0,
          }}
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 + 0.5, ease: "easeInOut" }}
            style={{
              transformOrigin: "left",
              height: "100%",
              background: "linear-gradient(90deg, rgba(201,169,110,0.6), rgba(201,169,110,0.2))",
            }}
          />
        </div>
      )}

      {/* Circle node */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
        transition={{ duration: 0.5, delay: index * 0.2, ease: [0.34, 1.56, 0.64, 1] }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: "relative",
          zIndex: 1,
          width: "5rem",
          height: "5rem",
          borderRadius: "50%",
          border: `1px solid ${hovered ? "#C9A96E" : "rgba(201,169,110,0.4)"}`,
          background: hovered ? "rgba(201,169,110,0.12)" : "rgba(201,169,110,0.05)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "1.5rem",
          flexShrink: 0,
          transition: "all 0.3s ease",
          boxShadow: hovered ? "0 0 20px rgba(201,169,110,0.2), inset 0 0 20px rgba(201,169,110,0.05)" : "none",
          cursor: "default",
        }}
      >
        <span
          style={{
            position: "absolute",
            top: "-0.6rem",
            right: "-0.4rem",
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "0.55rem",
            fontWeight: 700,
            letterSpacing: "0.1em",
            color: "#C9A96E",
            background: "#080808",
            padding: "0.1rem 0.3rem",
            border: "1px solid rgba(201,169,110,0.3)",
          }}
        >
          {step.number}
        </span>
        <span style={{ color: hovered ? "#C9A96E" : "rgba(201,169,110,0.7)", transition: "color 0.3s ease" }}>
          {step.icon}
        </span>
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, delay: index * 0.2 + 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ textAlign: "center", padding: "0 0.5rem" }}
      >
        <p
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "0.55rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#C9A96E",
            marginBottom: "0.4rem",
          }}
        >
          {step.subtitle}
        </p>
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(1.1rem, 1.5vw, 1.35rem)",
            fontWeight: 600,
            color: "#F5F0E8",
            marginBottom: "0.8rem",
            lineHeight: 1.2,
          }}
        >
          {step.title}
        </h3>
        <p
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "0.95rem",
            lineHeight: 1.9,
            color: "rgba(245,240,232,0.78)",
            maxWidth: "22ch",
            margin: "0 auto",
          }}
        >
          {step.description}
        </p>
      </motion.div>
    </div>
  );
}

/* ─── Mobile step card (vertical layout) ─── */
function StepCardMobile({ step, index, total }: { step: Step; index: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const isLast = index === total - 1;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        display: "flex",
        flexDirection: "row",
        gap: "1.25rem",
        alignItems: "flex-start",
      }}
    >
      {/* Left column: circle + vertical line */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          flexShrink: 0,
        }}
      >
        {/* Circle */}
        <div
          style={{
            position: "relative",
            width: "3.5rem",
            height: "3.5rem",
            borderRadius: "50%",
            border: "1px solid rgba(201,169,110,0.5)",
            background: "rgba(201,169,110,0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <span
            style={{
              position: "absolute",
              top: "-0.5rem",
              right: "-0.3rem",
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "0.5rem",
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: "#C9A96E",
              background: "#080808",
              padding: "0.1rem 0.25rem",
              border: "1px solid rgba(201,169,110,0.3)",
            }}
          >
            {step.number}
          </span>
          <span style={{ color: "rgba(201,169,110,0.8)" }}>{step.icon}</span>
        </div>

        {/* Vertical connecting line */}
        {!isLast && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 + 0.3, ease: "easeInOut" }}
            style={{
              width: "1px",
              flex: 1,
              minHeight: "2rem",
              marginTop: "0.5rem",
              background: "linear-gradient(180deg, rgba(201,169,110,0.5), rgba(201,169,110,0.1))",
              transformOrigin: "top",
            }}
          />
        )}
      </div>

      {/* Right column: text content */}
      <div style={{ paddingBottom: isLast ? 0 : "2.5rem", paddingTop: "0.4rem" }}>
        <p
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "0.55rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#C9A96E",
            marginBottom: "0.3rem",
          }}
        >
          {step.subtitle}
        </p>
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.3rem",
            fontWeight: 600,
            color: "#F5F0E8",
            marginBottom: "0.6rem",
            lineHeight: 1.2,
          }}
        >
          {step.title}
        </h3>
        <p
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "1rem",
            lineHeight: 2.0,
            color: "rgba(245,240,232,0.82)",
          }}
        >
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function ProcessSection() {
  const { t } = useLanguage();
  const STEPS: Step[] = t.process.steps.map((s, i) => ({
    number: s.num,
    title: s.title,
    subtitle: s.desc,
    description: s.detail,
    icon: STEP_ICONS[i],
  }));
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section
      style={{
        background: "linear-gradient(180deg, #0a0a0a 0%, #060606 100%)",
        padding: "clamp(5rem, 10vw, 10rem) 0",
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid rgba(201,169,110,0.08)",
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
          fontSize: "clamp(5rem, 15vw, 18rem)",
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 700,
          color: "rgba(201,169,110,0.022)",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          userSelect: "none",
          letterSpacing: "0.05em",
        }}
      >
        REALIZACJA
      </div>

      {/* Top decorative line */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: "10%",
          right: "10%",
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(201,169,110,0.3), transparent)",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ marginBottom: "5rem" }}
        >
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "0.7rem",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "#C9A96E",
              marginBottom: "1rem",
            }}
          >
            {t.process.tag.toUpperCase()}
          </p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.2rem, 5vw, 4rem)",
              fontWeight: 600,
              color: "#F5F0E8",
              lineHeight: 1.1,
              margin: "0 0 1rem",
            }}
          >
            {t.process.title.split(" ")[0]}{" "}
            <em
              style={{
                fontStyle: "italic",
                background: "linear-gradient(135deg, #C9A96E 0%, #E8D5A3 50%, #C9A96E 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {t.process.title.split(" ").slice(1).join(" ")}
            </em>
          </h2>
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
            fontSize: "1rem",
            lineHeight: 1.9,
            color: "rgba(245,240,232,0.75)",
            maxWidth: "38ch",
              margin: 0,
            }}
          >
            {t.process.subtitle}
          </p>
          <div
            style={{
              width: "4rem",
              height: "1px",
              background: "linear-gradient(90deg, #C9A96E, transparent)",
              marginTop: "2rem",
            }}
          />
        </motion.div>

        {/* ── DESKTOP timeline (md and above) ── */}
        <div className="hidden md:flex" style={{ gap: "0", alignItems: "flex-start", position: "relative" }}>
          {STEPS.map((step, i) => (
            <StepCardDesktop key={step.number} step={step} index={i} total={STEPS.length} />
          ))}
        </div>

        {/* ── MOBILE timeline (below md) ── */}
        <div className="flex flex-col md:hidden" style={{ gap: "0" }}>
          {STEPS.map((step, i) => (
            <StepCardMobile key={step.number} step={step} index={i} total={STEPS.length} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            marginTop: "5rem",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "2rem",
            padding: "2.5rem",
            border: "1px solid rgba(201,169,110,0.15)",
            background: "rgba(201,169,110,0.03)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Corner accents */}
          {[
            { top: 0, left: 0, borderTop: true, borderLeft: true },
            { top: 0, right: 0, borderTop: true, borderRight: true },
            { bottom: 0, left: 0, borderBottom: true, borderLeft: true },
            { bottom: 0, right: 0, borderBottom: true, borderRight: true },
          ].map((corner, i) => (
            <div
              key={i}
              aria-hidden
              style={{
                position: "absolute",
                width: "1.5rem",
                height: "1.5rem",
                ...(corner.top !== undefined && { top: 0 }),
                ...(corner.bottom !== undefined && { bottom: 0 }),
                ...(corner.left !== undefined && { left: 0 }),
                ...(corner.right !== undefined && { right: 0 }),
                borderTop: corner.borderTop ? "1px solid #C9A96E" : "none",
                borderBottom: corner.borderBottom ? "1px solid #C9A96E" : "none",
                borderLeft: corner.borderLeft ? "1px solid #C9A96E" : "none",
                borderRight: corner.borderRight ? "1px solid #C9A96E" : "none",
              }}
            />
          ))}

          <div>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)",
                fontWeight: 600,
                color: "#F5F0E8",
                margin: "0 0 0.4rem",
              }}
            >
              {t.process.ctaCall}
            </p>
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "1rem",
                letterSpacing: "0.05em",
                color: "rgba(245,240,232,0.82)",
                margin: 0,
              }}
            >
              {t.process.steps[0].title} — {t.process.steps[0].desc}
            </p>
          </div>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a
              href="#kontakt"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" });
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.6rem",
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#080808",
                textDecoration: "none",
                padding: "0.9rem 2rem",
                background: "linear-gradient(135deg, #C9A96E 0%, #E8D5A3 100%)",
                transition: "all 0.3s ease",
                fontWeight: 600,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background =
                  "linear-gradient(135deg, #E8D5A3 0%, #C9A96E 100%)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background =
                  "linear-gradient(135deg, #C9A96E 0%, #E8D5A3 100%)";
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              {t.process.ctaCall}
            </a>
            <a
              href="tel:728502812"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.6rem",
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#C9A96E",
                textDecoration: "none",
                padding: "0.9rem 2rem",
                border: "1px solid rgba(201,169,110,0.5)",
                background: "transparent",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.background = "rgba(201,169,110,0.1)";
                el.style.borderColor = "#C9A96E";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.background = "transparent";
                el.style.borderColor = "rgba(201,169,110,0.5)";
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.61 4.9 2 2 0 0 1 3.58 2.72h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.35a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              728 502 812
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom decorative line */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: 0,
          left: "10%",
          right: "10%",
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(201,169,110,0.2), transparent)",
        }}
      />
    </section>
  );
}
