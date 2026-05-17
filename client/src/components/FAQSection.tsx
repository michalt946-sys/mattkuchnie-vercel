/**
 * FAQSection — Sekcja najczęściej zadawanych pytań
 * Design: Złoty Atelier — ciemne tło, złote akcenty, Cormorant Garamond
 * Layout: nagłówek + lista akordeonów
 * Animacje: płynne rozwijanie z framer-motion, złoty indykator, hover glow
 */

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: "q1",
    category: "Koszty",
    question: "Ile kosztuje kuchnia na wymiar?",
    answer:
      "Cena kuchni na wymiar zależy od wielu czynników: metrażu, wybranych materiałów, frontów, sprzętu AGD oraz stopnia skomplikowania projektu. Orientacyjnie, nasze realizacje zaczynają się od około 15 000 zł za prostą kuchnię w standardzie podstawowym, a projekty premium mogą sięgać 80 000 zł i więcej. Każda wycena jest indywidualna i bezpłatna — po konsultacji i pomiarach przygotowujemy szczegółową ofertę bez ukrytych kosztów.",
  },
  {
    id: "q2",
    category: "Koszty",
    question: "Czy konsultacja i projekt są płatne?",
    answer:
      "Pierwsza konsultacja jest całkowicie bezpłatna i niezobowiązująca. Spotykamy się w naszym studio lub przeprowadzamy konsultację online. Projekt 3D z wizualizacją przygotowujemy po podpisaniu umowy i wpłacie zaliczki — jego koszt jest wliczony w cenę mebli. Nie pobieramy osobnych opłat za projektowanie."
  },
  {
    id: "q3",
    category: "Proces",
    question: "Jak długo trwa realizacja kuchni na wymiar?",
    answer:
      "Standardowy czas realizacji wynosi od 6 do 10 tygodni od momentu zatwierdzenia projektu i wpłaty zaliczki. Na czas oczekiwania wpływa stopień skomplikowania projektu, dostępność wybranych materiałów oraz aktualny harmonogram produkcji. W przypadku prostszych projektów możliwe jest skrócenie czasu do 4–5 tygodni. Dokładny termin podajemy przy podpisaniu umowy i go dotrzymujemy.",
  },
  {
    id: "q4",
    category: "Proces",
    question: "Czy zajmujecie się też montażem i podłączeniem sprzętu AGD?",
    answer:
      "Tak — oferujemy kompleksową realizację. Nasz doświadczony zespół montażowy instaluje meble, blaty, oświetlenie oraz podłącza sprzęt AGD (piekarniki, płyty indukcyjne, zmywarki, lodówki). Współpracujemy z elektrykami i hydraulikami, więc możemy skoordynować cały proces. Klient otrzymuje gotową do użytku kuchnię — bez konieczności szukania dodatkowych wykonawców.",
  },
  {
    id: "q5",
    category: "Obszar",
    question: "Na jakim obszarze działacie?",
    answer:
      "Specjalizujemy się w realizacjach na terenie Warszawy i aglomeracji warszawskiej (do ok. 60 km od centrum). Realizujemy jednak projekty w całej Polsce — w przypadku odleglejszych lokalizacji doliczamy koszty dojazdu i ewentualnego noclegu ekipy montażowej. Skontaktuj się z nami, a ustalimy szczegóły dla Twojej lokalizacji.",
  },
  {
    id: "q6",
    category: "Jakość",
    question: "Jaką gwarancję dajecie na meble kuchenne?",
    answer:
      "Udzielamy 5-letniej gwarancji na meble kuchenne i 2-letniej na sprzęt AGD (zgodnie z gwarancją producenta). Gwarancja obejmuje wady materiałowe i wykonawcze. W razie problemów reagujemy w ciągu 48 godzin roboczych. Nasze meble produkowane są w certyfikowanych fabrykach z materiałów posiadających atesty jakości i bezpieczeństwa.",
  },
  {
    id: "q7",
    category: "Proces",
    question: "Czy mogę wprowadzać zmiany w projekcie po jego zatwierdzeniu?",
    answer:
      "Zmiany są możliwe do momentu przekazania projektu do produkcji, czyli zazwyczaj przez pierwsze 1–2 tygodnie od podpisania umowy. Drobne korekty (np. zmiana koloru frontów, uchwytów) są bezpłatne. Większe zmiany strukturalne mogą wiązać się z korektą wyceny i wydłużeniem terminu realizacji. Dlatego tak ważna jest dokładna konsultacja na etapie projektowania.",
  },
  {
    id: "q8",
    category: "Jakość",
    question: "Z jakich materiałów wykonujecie meble?",
    answer:
      "Współpracujemy z czołowymi producentami europejskimi, głównie niemieckimi. Korpusy wykonujemy z płyty wiórowej lub MDF klasy E1 (niska emisja formaldehydu), fronty dostępne są w wersjach lakierowanych, fornirowanych, akrylowych oraz z naturalnego drewna. Blaty oferujemy w granicie, marmurze, kwarcycie, ceramice oraz laminatach wysokociśnieniowych. Wszystkie materiały posiadają certyfikaty jakości i bezpieczeństwa.",
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  Koszty: "#C9A96E",
  Proces: "#A8C5B5",
  Obszar: "#B5A8C5",
  Jakość: "#C5B5A8",
};

function FAQAccordionItem({
  item,
  isOpen,
  onToggle,
  index,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const categoryColor = CATEGORY_COLORS[item.category] ?? "#C9A96E";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        borderBottom: "1px solid rgba(201,169,110,0.1)",
        overflow: "hidden",
      }}
    >
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        style={{
          width: "100%",
          background: "none",
          border: "none",
          padding: "1.6rem 0",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "1.5rem",
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        {/* Left: category badge + question */}
        <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", flex: 1, minWidth: 0 }}>
          {/* Category dot */}
          <span
            style={{
              display: "inline-block",
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: categoryColor,
              flexShrink: 0,
              marginTop: "0.5rem",
              boxShadow: isOpen ? `0 0 8px ${categoryColor}` : "none",
              transition: "box-shadow 0.3s ease",
            }}
          />
          <div style={{ flex: 1, minWidth: 0 }}>
            {/* Category label */}
            <span
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "0.55rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: categoryColor,
                display: "block",
                marginBottom: "0.3rem",
                opacity: 0.8,
              }}
            >
              {item.category}
            </span>
            {/* Question */}
            <span
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(1rem, 1.6vw, 1.25rem)",
                fontWeight: 600,
                color: isOpen ? "#F5F0E8" : "rgba(245,240,232,0.8)",
                lineHeight: 1.3,
                transition: "color 0.3s ease",
                display: "block",
              }}
            >
              {item.question}
            </span>
          </div>
        </div>

        {/* Right: expand icon */}
        <div
          style={{
            width: "2rem",
            height: "2rem",
            borderRadius: "50%",
            border: `1px solid ${isOpen ? "rgba(201,169,110,0.6)" : "rgba(201,169,110,0.2)"}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            marginTop: "0.1rem",
            background: isOpen ? "rgba(201,169,110,0.1)" : "transparent",
            transition: "all 0.3s ease",
          }}
        >
          <motion.svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke={isOpen ? "#C9A96E" : "rgba(245,240,232,0.75)"}
            strokeWidth="2"
            strokeLinecap="round"
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </motion.svg>
        </div>
      </button>

      {/* Answer */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ overflow: "hidden" }}
          >
            <div
              style={{
                paddingBottom: "1.6rem",
                paddingLeft: "1.375rem",
                borderLeft: `1px solid ${categoryColor}30`,
                marginLeft: "0.2rem",
              }}
            >
              <p
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "1rem",
                  lineHeight: 2.0,
                  color: "rgba(245,240,232,0.82)",
                  margin: 0,
                  paddingLeft: "0.75rem",
                }}
              >
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  const { t } = useLanguage();
  const FAQ_ITEMS_DYNAMIC: FAQItem[] = t.faq.items.map((item, i) => ({
    id: `q${i + 1}`,
    category: item.cat,
    question: item.q,
    answer: item.a,
  }));
  const CATEGORY_COLORS_DYNAMIC: Record<string, string> = {};
  t.faq.categories.forEach((c) => { CATEGORY_COLORS_DYNAMIC[c.label] = c.color; });
  const [openId, setOpenId] = useState<string | null>("q1");
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-80px" });

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      style={{
        background: "#080808",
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
          right: "-5%",
          transform: "translateY(-50%)",
          fontSize: "clamp(6rem, 18vw, 22rem)",
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 700,
          color: "rgba(201,169,110,0.018)",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          userSelect: "none",
          letterSpacing: "0.05em",
        }}
      >
        FAQ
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
          background: "linear-gradient(90deg, transparent, rgba(201,169,110,0.25), transparent)",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Two-column layout: header left, accordion right */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "4rem",
          }}
          className="lg:grid-cols-[2fr_3fr]"
        >
          {/* Left: header */}
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, x: -24 }}
            animate={isHeaderInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ position: "sticky", top: "6rem", alignSelf: "start" }}
          >
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "0.7rem",
                letterSpacing: "0.3em",
                color: "#C9A96E",
                textTransform: "uppercase",
                marginBottom: "1.2rem",
              }}
            >
              {t.faq.tag}
            </p>

            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(2.5rem, 4vw, 4rem)",
                fontWeight: 600,
                color: "#F5F0E8",
                lineHeight: 1.1,
                marginBottom: "1.5rem",
              }}
            >
              {t.faq.title}
            </h2>

            {/* Gold divider */}
            <div
              style={{
                width: "3rem",
                height: "1px",
                background: "linear-gradient(90deg, #C9A96E, transparent)",
                marginBottom: "1.5rem",
              }}
            />

            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "1rem",
                lineHeight: 1.9,
                color: "rgba(245,240,232,0.72)",
                marginBottom: "2.5rem",
              }}
            >
              {t.faq.subtitle}
            </p>

            {/* Category legend */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {Object.entries(CATEGORY_COLORS_DYNAMIC).map(([cat, color]) => (
                <div key={cat} style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                  <span
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: color,
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: "0.6rem",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "rgba(245,240,232,0.72)",
                    }}
                  >
                    {cat}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div style={{ marginTop: "3rem" }}>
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
                  color: "#C9A96E",
                  textDecoration: "none",
                  borderBottom: "1px solid rgba(201,169,110,0.3)",
                  paddingBottom: "0.3rem",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderBottomColor = "#C9A96E";
                  el.style.gap = "0.8rem";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderBottomColor = "rgba(201,169,110,0.3)";
                  el.style.gap = "0.5rem";
                }}
              >
                {t.faq.ctaLabel}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Right: accordion list */}
          <div
            style={{
              borderTop: "1px solid rgba(201,169,110,0.1)",
              paddingTop: "1.5rem",
            }}
          >
            {FAQ_ITEMS_DYNAMIC.map((item, index) => (
              <FAQAccordionItem
                key={item.id}
                item={item}
                isOpen={openId === item.id}
                onToggle={() => toggle(item.id)}
                index={index}
              />
            ))}
          </div>
        </div>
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
