/* ============================================================
   SEKCJA INSPIRACJI — Nobilia Kitchen Gallery
   6 starannie wybranych aranżacji z unikalnymi opisami PL
   ============================================================ */

import { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

interface InspirationItem {
  id: number;
  image: string;
  alt: string;
  style: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

const INSPIRATIONS: InspirationItem[] = [
  {
    id: 1,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/insp-senso-488-styled_f5dbc64e.webp",
    style: "Minimalistyczny zen",
    title: "Biel, która zachwyca",
    alt: "Kuchnia minimalistyczna na wymiar — Nobilia SENSO 488 Premium honed white, Matt Kuchnie Warszawa",
    subtitle: "SENSO 488 — Premium honed white",
    description:
      "Matowe fronty w odcieniu premium white to dowód na to, że prostota może być luksusem. Aksamitna w dotyku powierzchnia pochłania światło i tworzy wyjątkowo spokojną atmosferę. Wyspa z drewnianymi uchwytami Como oak przełamuje chłód bieli ciepłem natury — kuchnia, która zaprasza do gotowania i relaksu jednocześnie.",
    tags: ["Matt Premium", "Wyspa", "Drewno", "Minimalizm"],
  },
  {
    id: 2,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/insp-riva-892-styled_5c181592.webp",
    style: "Miejski industrializm",
    title: "Beton w centrum uwagi",
    alt: "Kuchnia industrialna na wymiar — Nobilia RIVA 892 Concrete grey, meble kuchenne Matt Kuchnie",
    subtitle: "RIVA 892 — Concrete grey",
    description:
      "Surowy urok betonu przeniesiony do kuchni — bez kompromisów w kwestii trwałości i estetyki. Fronty z reprodukcją betonu w szarości tworzą przestrzeń o wyraźnym charakterze, idealną do nowoczesnych apartamentów i loftów. Łatwa w utrzymaniu powierzchnia i spójny blat betonowy to połączenie stylu z praktycznością.",
    tags: ["Beton", "Loft", "Urban", "Wyspa"],
  },
  {
    id: 3,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/insp-nordic-791-styled_6b092fff.webp",
    style: "Nordycka odwaga",
    title: "Czarny charakter",
    alt: "Kuchnia nowoczesna czarna na wymiar — Nobilia NORDIC 791 Black matt, Matt Kuchnie Warszawa",
    subtitle: "NORDIC 791 — Black Perfect matt",
    description:
      "Kuchnia dla tych, którzy wiedzą, czego chcą. Głęboka czerń w matowym lakierze z klasyczną ramką frontów to wyraz miejskiej estetyki i nordyckiej precyzji. Otwarte półki z metalowymi akcesoriami i drewniany blat tworzą przestrzeń pełną osobowości — odważną, a zarazem funkcjonalną na co dzień.",
    tags: ["Czerń", "Ramka", "Loft", "Półki otwarte"],
  },
  {
    id: 4,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/insp-cascada-774-styled_ed950839.webp",
    style: "Nowoczesna wiejskość",
    title: "Cottage bez kiczu",
    alt: "Kuchnia w stylu cottage na wymiar — Nobilia CASCADA 774 White, projekt Matt Kuchnie",
    subtitle: "CASCADA 774 — White",
    description:
      "Elegancja cottage style w nowoczesnym wydaniu — bez zbędnej ornamentyki, za to z duszą. Białe fronty z pionowymi panelami i drewnianymi uchwytami z litego dębu wprowadzają do kuchni ciepło i autentyczność. Przeszklone szafy górne eksponują ulubione naczynia, a otwarta przestrzeń zachęca do wspólnego gotowania.",
    tags: ["Cottage", "Dąb", "Przeszklenia", "Biel"],
  },
  {
    id: 5,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/insp-novalux-513-styled_c7072fe3.webp",
    style: "Designerski połysk",
    title: "Taupe — odcień luksusu",
    alt: "Kuchnia wysoki połysk na wymiar — Nobilia NOVALUX 513 Taupe gray, meble kuchenne Warszawa",
    subtitle: "NOVALUX 513 — Taupe gray high gloss",
    description:
      "Wysoki połysk w ciepłym odcieniu taupe to połączenie, które robi wrażenie. Lakierowane fronty z promieniowaniem 1,8 mm krawędzi odbijają światło i nadają kuchni głębię godną ekskluzywnego wnętrza. Czarny granit na blacie i brązowe metalowe uchwyty dopełniają kompozycję — kuchnia, która jest dziełem sztuki.",
    tags: ["Wysoki połysk", "Taupe", "Granit", "Luksus"],
  },
  {
    id: 6,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663557567248/BUfE3jy9EqphQpHaGhSB5C/insp-structura-407-styled_d0cc7f97.webp",
    style: "Natura i harmonia",
    title: "Orzech i zieleń",
    alt: "Kuchnia z drewnem na wymiar — Nobilia STRUCTURA 407 Milano walnut, Matt Kuchnie Warszawa",
    subtitle: "STRUCTURA 407 — Milano walnut",
    description:
      "Połączenie ciepłego orzecha Milano z matowymi frontami w kolorze oliwkowej zieleni tworzy kuchnię pełną naturalnej harmonii. Bezuchwytowe szafy wysokie z funkcją push-to-open i wyraźna faktura drewna sprawiają, że przestrzeń oddycha — to wnętrze, które uspokaja i inspiruje do kulinarnych eksperymentów.",
    tags: ["Orzech", "Zieleń", "Push-to-open", "Natura"],
  },
];

export default function InspirationSection() {
  const { t } = useLanguage();
  // Merge static image/subtitle data with translated text from LanguageContext
  const items = INSPIRATIONS.map((item, i) => ({
    ...item,
    style: t.inspirations.items[i]?.style ?? item.style,
    title: t.inspirations.items[i]?.title ?? item.title,
    description: t.inspirations.items[i]?.description ?? item.description,
    tags: t.inspirations.items[i]?.tags ?? item.tags,
  }));
  const [activeItem, setActiveItem] = useState<InspirationItem | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Lock scroll when modal open
  useEffect(() => {
    if (activeItem) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [activeItem]);

  return (
    <section
      ref={sectionRef}
      id="inspiracje"
      style={{
        padding: "8rem 0",
        background: "#0A0A0A",
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid rgba(201, 169, 110, 0.1)",
      }}
    >
      {/* Watermark */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          right: "-3%",
          transform: "translateY(-50%)",
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(6rem, 15vw, 14rem)",
          fontWeight: 700,
          color: "rgba(201, 169, 110, 0.03)",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          userSelect: "none",
          pointerEvents: "none",
          whiteSpace: "nowrap",
        }}
      >
        {t.inspirations.title.toUpperCase()}
      </div>

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "5rem",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}
        >
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "0.6rem",
              fontWeight: 500,
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              color: "#C9A96E",
              marginBottom: "1.5rem",
            }}
          >
            {t.inspirations.tag}
          </p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.5rem, 4vw, 4.5rem)",
              fontWeight: 600,
              color: "#F0EBE0",
              lineHeight: 1.1,
              marginBottom: "0.5rem",
            }}
          >
            {t.inspirations.title}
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
            {t.inspirations.titleItalic}
          </h2>
          <div
            style={{
              width: "60px",
              height: "1px",
              background: "linear-gradient(90deg, transparent, #C9A96E, transparent)",
              margin: "0 auto 2rem",
            }}
          />
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "1rem",
              fontWeight: 400,
              lineHeight: 2.0,
              color: "rgba(240, 235, 224, 0.78)",
              maxWidth: "560px",
              margin: "0 auto",
            }}
          >
            {t.inspirations.subtitle}
          </p>
        </div>

        {/* Masonry-style grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.5rem",
          }}
          className="inspiration-grid"
        >
          {items.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                position: "relative",
                cursor: "pointer",
                overflow: "hidden",
                aspectRatio: index === 1 || index === 4 ? "3/4" : "4/3",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(32px)",
                transition: `opacity 0.7s ease ${index * 0.1}s, transform 0.7s ease ${index * 0.1}s`,
                border: "1px solid rgba(201, 169, 110, 0.08)",
              }}
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  transition: "transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), filter 0.5s ease",
                  transform: hoveredId === item.id ? "scale(1.06)" : "scale(1)",
                  filter: hoveredId === item.id ? "brightness(0.6)" : "brightness(0.85)",
                }}
              />

              {/* Bottom gradient always visible */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "60%",
                  background: "linear-gradient(to top, rgba(8,8,8,0.9) 0%, rgba(8,8,8,0.4) 60%, transparent 100%)",
                  transition: "opacity 0.4s ease",
                }}
              />

              {/* Style tag */}
              <div
                style={{
                  position: "absolute",
                  top: "1.25rem",
                  left: "1.25rem",
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "0.55rem",
                  fontWeight: 500,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#C9A96E",
                  borderLeft: "2px solid #C9A96E",
                  paddingLeft: "0.6rem",
                  opacity: hoveredId === item.id ? 1 : 0.8,
                  transition: "opacity 0.3s ease",
                }}
              >
                {item.style}
              </div>

              {/* Bottom content */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: "1.5rem",
                }}
              >
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.4rem",
                    fontWeight: 600,
                    color: "#F0EBE0",
                    lineHeight: 1.2,
                    marginBottom: "0.25rem",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "0.6rem",
                    fontWeight: 400,
                    letterSpacing: "0.1em",
                    color: "rgba(201, 169, 110, 0.8)",
                    marginBottom: hoveredId === item.id ? "0.75rem" : "0",
                    transition: "margin 0.3s ease",
                  }}
                >
                  {item.subtitle}
                </p>

                {/* Tags — visible on hover */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.4rem",
                    maxHeight: hoveredId === item.id ? "60px" : "0",
                    overflow: "hidden",
                    transition: "max-height 0.4s ease",
                  }}
                >
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontSize: "0.5rem",
                        fontWeight: 500,
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        color: "rgba(240, 235, 224, 0.78)",
                        border: "1px solid rgba(201, 169, 110, 0.25)",
                        padding: "0.2rem 0.5rem",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA hint */}
                <p
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "0.55rem",
                    fontWeight: 500,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "#C9A96E",
                    marginTop: "0.75rem",
                    opacity: hoveredId === item.id ? 1 : 0,
                    transform: hoveredId === item.id ? "translateY(0)" : "translateY(8px)",
                    transition: "opacity 0.3s ease 0.1s, transform 0.3s ease 0.1s",
                  }}
                >
                  {t.inspirations.clickHint}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          style={{
            textAlign: "center",
            marginTop: "4rem",
            opacity: visible ? 1 : 0,
            transition: "opacity 1s ease 0.6s",
          }}
        >
          <a
            href="#kontakt"
            style={{
              display: "inline-block",
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "0.65rem",
              fontWeight: 600,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#080808",
              background: "linear-gradient(135deg, #C9A96E 0%, #E8D5A3 50%, #C9A96E 100%)",
              backgroundSize: "200% 200%",
              padding: "1rem 2.5rem",
              textDecoration: "none",
              transition: "background-position 0.5s ease, transform 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundPosition = "100% 100%";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundPosition = "0% 0%";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            {t.inspirations.cta}
          </a>
        </div>
      </div>

      {/* Modal / Lightbox */}
      {activeItem && (
        <div
          onClick={() => setActiveItem(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(0, 0, 0, 0.92)",
            backdropFilter: "blur(12px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#0F0F0F",
              border: "1px solid rgba(201, 169, 110, 0.2)",
              maxWidth: "900px",
              width: "100%",
              maxHeight: "90vh",
              overflow: "auto",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              position: "relative",
            }}
          >
            {/* Close button */}
            <button
              onClick={() => setActiveItem(null)}
              style={{
                position: "absolute",
                top: "1rem",
                right: "1rem",
                zIndex: 10,
                width: "36px",
                height: "36px",
                background: "rgba(8,8,8,0.8)",
                border: "1px solid rgba(201,169,110,0.3)",
                color: "#C9A96E",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.2rem",
                lineHeight: 1,
              }}
            >
              ×
            </button>

            {/* Image */}
            <div style={{ overflow: "hidden" }}>
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  minHeight: "400px",
                }}
              />
            </div>

            {/* Content */}
            <div style={{ padding: "3rem 2.5rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              {/* Gold top line */}
              <div style={{ width: "40px", height: "2px", background: "#C9A96E", marginBottom: "1.5rem" }} />

              <p
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "0.55rem",
                  fontWeight: 500,
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "#C9A96E",
                  marginBottom: "0.75rem",
                }}
              >
                {activeItem.style}
              </p>

              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "2.2rem",
                  fontWeight: 600,
                  color: "#F0EBE0",
                  lineHeight: 1.1,
                  marginBottom: "0.5rem",
                }}
              >
                {activeItem.title}
              </h3>

              <p
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "0.65rem",
                  fontWeight: 400,
                  letterSpacing: "0.1em",
                  color: "rgba(201, 169, 110, 0.7)",
                  marginBottom: "1.5rem",
                }}
              >
                {activeItem.subtitle}
              </p>

              <div style={{ width: "40px", height: "1px", background: "rgba(201,169,110,0.3)", marginBottom: "1.5rem" }} />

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
                {activeItem.description}
              </p>

              {/* Tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2.5rem" }}>
                {activeItem.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: "0.5rem",
                      fontWeight: 500,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "rgba(240, 235, 224, 0.78)",
                      border: "1px solid rgba(201, 169, 110, 0.25)",
                      padding: "0.3rem 0.75rem",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href="#kontakt"
                onClick={() => setActiveItem(null)}
                style={{
                  display: "inline-block",
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "0.6rem",
                  fontWeight: 600,
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "#080808",
                  background: "linear-gradient(135deg, #C9A96E 0%, #E8D5A3 50%, #C9A96E 100%)",
                  backgroundSize: "200% 200%",
                  padding: "0.85rem 2rem",
                  textDecoration: "none",
                  alignSelf: "flex-start",
                }}
              >
                {t.inspirations.enquire}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 900px) {
          .inspiration-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 600px) {
          .inspiration-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
