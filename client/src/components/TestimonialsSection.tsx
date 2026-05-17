/**
 * TestimonialsSection — Sekcja opinii klientów
 * Design: Złoty Atelier — ciemne tło, złote akcenty, Cormorant Garamond
 * Trzy recenzje z ocenami gwiazdkowymi, cytatami i danymi klientów
 * Animacje: scroll-reveal, hover glow, złota linia dekoracyjna
 */

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Testimonial {
  id: number;
  rating: number;
  quote: string;
  author: string;
  location: string;
  project: string;
  initials: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    rating: 5,
    quote:
      "Dziękujemy firmie Matt Kuchnie, trudno jest wprost wyrazić, z jaką przyjemnością dla nas była współpraca z Panem Michałem. Jesteśmy pod ogromnym wrażeniem pasji, wiedzy oraz kompetencji projektanta. Od pierwszego spotkania czuliśmy, że trafiliśmy w odpowiednie ręce – każdy etap realizacji był dokładnie przemyślany, a nasze potrzeby i oczekiwania zostały nie tylko wysłuchane, ale wręcz przewyższone. Profesjonalne doradztwo, dbałość o detale oraz pełne zaangażowanie sprawiły, że cały proces przebiegł sprawnie i bez stresu. Efekt końcowy przerósł nasze oczekiwania – kuchnia jest nie tylko piękna, ale przede wszystkim funkcjonalna i dopracowana w każdym szczególe. Z pełnym przekonaniem polecamy firmę Matt Kuchnie każdemu, kto szuka jakości, profesjonalizmu i indywidualnego podejścia.",
    author: "Beata Ferenc",
    location: "Polska",
    project: "Kuchnia na wymiar",
    initials: "BF",
  },
  {
    id: 2,
    rating: 5,
    quote:
      "Pan Michał projektował nam kuchnię 10 lat temu, więc zadowoleni z trwałości mebli Nobilia zgłosiliśmy się do niego po projekt do nowego mieszkania. Obsługa na najwyższym poziomie to za mało by opisać jak świetnie się z Panem współpracuje. Wkłada w to serce i zaangażowaniem zdecydowanie wykracza poza standardowy zakres usług \"meblarzy\". Kuchnie z wizualizacjami, na wiele różnych wariantów, szczegółowe plany przyłączy dla wykonawców i bycie pod telefonem na każde zapytanie. Finalny projekt wyszedł tak jak sobie wymarzyliśmy (a może i lepiej :)), wszystkie szerokości i wymiary szafek dało się dostosować by wyglądała jak szyta na miarę. Kto ma wątpliwość może się śmiało umawiać na spotkanie.",
    author: "Martyna Gmurczyk",
    location: "Polska",
    project: "Kuchnia Nobilia · powrót po 10 latach",
    initials: "MG",
  },
  {
    id: 3,
    rating: 5,
    quote:
      "If you planning to have new kitchen or replace old with new one i strongly recommend Nobilia Matt Kuchnie as your most profesional and experienced desing of complex and advanced fully made in Germany kitchen supplier to cater to your requirements. They not only optimizing kitchen designated space and all AGD ergonomic location but making sure that installation of individual components are to AGD supplier requirements in my case SIEMENS.",
    author: "Chris Sanders",
    location: "Polska",
    project: "Kuchnia Nobilia · 25 paź 2023",
    initials: "CS",
  },
  {
    id: 4,
    rating: 5,
    quote:
      "Serdecznie dziękuję za dotychczasową współpracę. Kuchnia jest najlepszym, najbardziej udanym elementem naszego domu! Obyśmy tylko takich profesjonalistów spotykali na naszej drodze!",
    author: "Stella Romańska",
    location: "Polska",
    project: "Kuchnia na wymiar",
    initials: "SR",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div style={{ display: "flex", gap: "0.3rem", marginBottom: "1.5rem" }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={i < rating ? "#C9A96E" : "none"}
          stroke="#C9A96E"
          strokeWidth="1.5"
          style={{
            filter: i < rating ? "drop-shadow(0 0 4px rgba(201,169,110,0.6))" : "none",
          }}
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        padding: "2.5rem",
        background: hovered
          ? "linear-gradient(135deg, rgba(201,169,110,0.07) 0%, rgba(201,169,110,0.02) 100%)"
          : "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)",
        border: `1px solid ${hovered ? "rgba(201,169,110,0.4)" : "rgba(201,169,110,0.15)"}`,
        transition: "all 0.4s cubic-bezier(0.25,0.46,0.45,0.94)",
        cursor: "default",
        overflow: "hidden",
      }}
    >
      {/* Subtle corner accent top-left */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "2rem",
          height: "2rem",
          borderTop: `1px solid ${hovered ? "#C9A96E" : "rgba(201,169,110,0.4)"}`,
          borderLeft: `1px solid ${hovered ? "#C9A96E" : "rgba(201,169,110,0.4)"}`,
          transition: "border-color 0.4s ease",
        }}
      />
      {/* Subtle corner accent bottom-right */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          right: 0,
          width: "2rem",
          height: "2rem",
          borderBottom: `1px solid ${hovered ? "#C9A96E" : "rgba(201,169,110,0.4)"}`,
          borderRight: `1px solid ${hovered ? "#C9A96E" : "rgba(201,169,110,0.4)"}`,
          transition: "border-color 0.4s ease",
        }}
      />

      {/* Large decorative quote mark */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "1rem",
          right: "1.5rem",
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "8rem",
          lineHeight: 1,
          color: "rgba(201,169,110,0.06)",
          fontWeight: 700,
          pointerEvents: "none",
          userSelect: "none",
          transition: "color 0.4s ease",
          ...(hovered && { color: "rgba(201,169,110,0.1)" }),
        }}
      >
        "
      </div>

      {/* Stars */}
      <StarRating rating={testimonial.rating} />

      {/* Quote */}
      <blockquote
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(1rem, 1.5vw, 1.15rem)",
          fontWeight: 400,
          fontStyle: "italic",
          lineHeight: 1.8,
          color: "rgba(245,240,232,0.8)",
          margin: "0 0 2rem",
          position: "relative",
          zIndex: 1,
        }}
      >
        "{testimonial.quote}"
      </blockquote>

      {/* Divider */}
      <div
        style={{
          width: "3rem",
          height: "1px",
          background: `linear-gradient(90deg, ${hovered ? "#C9A96E" : "rgba(201,169,110,0.5)"}, transparent)`,
          marginBottom: "1.5rem",
          transition: "background 0.4s ease",
        }}
      />

      {/* Author */}
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        {/* Avatar */}
        <div
          style={{
            width: "2.8rem",
            height: "2.8rem",
            flexShrink: 0,
            border: "1px solid rgba(201,169,110,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(201,169,110,0.08)",
            position: "relative",
          }}
        >
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1rem",
              fontWeight: 600,
              color: "#C9A96E",
              letterSpacing: "0.05em",
            }}
          >
            {testimonial.initials}
          </span>
        </div>

        <div>
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "1rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
              color: "#F5F0E8",
              margin: "0 0 0.2rem",
              textTransform: "uppercase",
            }}
          >
            {testimonial.author}
          </p>
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "0.65rem",
              letterSpacing: "0.12em",
              color: "rgba(201,169,110,0.7)",
              margin: "0 0 0.1rem",
              textTransform: "uppercase",
            }}
          >
            {testimonial.location}
          </p>
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "0.6rem",
              letterSpacing: "0.1em",
              color: "rgba(245,240,232,0.72)",
              margin: 0,
              textTransform: "uppercase",
            }}
          >
            {testimonial.project}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function TestimonialsSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      style={{
        background: "linear-gradient(180deg, #0a0a0a 0%, #080808 100%)",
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
          fontSize: "clamp(6rem, 18vw, 20rem)",
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 700,
          color: "rgba(201,169,110,0.025)",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          userSelect: "none",
          letterSpacing: "0.1em",
        }}
      >
        {t.testimonials.tag.toUpperCase()}
      </div>

      {/* Decorative horizontal line */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: "10%",
          right: "10%",
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(201,169,110,0.3), transparent)",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ marginBottom: "4rem" }}
        >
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
            {t.testimonials.tag.toUpperCase()}
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "2rem",
            }}
          >
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                fontWeight: 600,
                color: "#F5F0E8",
                lineHeight: 1.1,
                margin: 0,
              }}
            >
              {t.testimonials.title}{" "}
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
                {t.testimonials.titleItalic}
              </em>
            </h2>

            {/* Aggregate rating */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                padding: "1rem 1.5rem",
                border: "1px solid rgba(201,169,110,0.2)",
                background: "rgba(201,169,110,0.04)",
              }}
            >
              <div>
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "2.5rem",
                    fontWeight: 700,
                    color: "#C9A96E",
                    margin: 0,
                    lineHeight: 1,
                  }}
                >
                  5.0
                </p>
                <div style={{ display: "flex", gap: "0.2rem", margin: "0.3rem 0" }}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="#C9A96E"
                      stroke="none"
                      style={{ filter: "drop-shadow(0 0 3px rgba(201,169,110,0.5))" }}
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>
                <p
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "0.6rem",
                    letterSpacing: "0.15em",
                    color: "rgba(245,240,232,0.75)",
                    margin: 0,
                    textTransform: "uppercase",
                  }}
                >
                  {t.testimonials.aggregate}
                </p>
              </div>
              <div
                style={{
                  width: "1px",
                  height: "3rem",
                  background: "rgba(201,169,110,0.2)",
                }}
              />
              <div>
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "2.5rem",
                    fontWeight: 700,
                    color: "#F5F0E8",
                    margin: 0,
                    lineHeight: 1,
                  }}
                >
                  1000<span style={{ color: "#C9A96E" }}>+</span>
                </p>
                <p
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "0.6rem",
                    letterSpacing: "0.15em",
                    color: "rgba(245,240,232,0.75)",
                    margin: "0.5rem 0 0",
                    textTransform: "uppercase",
                  }}
                >
                  {t.testimonials.clients}
                </p>
              </div>
              <div
                style={{
                  width: "1px",
                  height: "3rem",
                  background: "rgba(201,169,110,0.2)",
                }}
              />
              {/* Przycisk Wszystkie opinie */}
              <div>
                <a
                  href="https://www.google.com/search?q=matt+kuchnie#mpd=~9931406096997898959/customers/reviews"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "0.58rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "#C9A96E",
                    textDecoration: "none",
                    padding: "0.55rem 1rem",
                    border: "1px solid rgba(201,169,110,0.35)",
                    background: "transparent",
                    transition: "all 0.3s ease",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.borderColor = "#C9A96E";
                    el.style.background = "rgba(201,169,110,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.borderColor = "rgba(201,169,110,0.35)";
                    el.style.background = "transparent";
                  }}
                >
                  {/* Logo Google */}
                  <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                  </svg>
                  {t.testimonials.tag}
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink: 0 }}>
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Gold divider */}
          <div
            style={{
              width: "4rem",
              height: "1px",
              background: "linear-gradient(90deg, #C9A96E, transparent)",
              marginTop: "2rem",
            }}
          />
        </motion.div>

        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            gap: "1.5rem",
          }}
        >
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            marginTop: "4rem",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(1.3rem, 2.5vw, 1.9rem)",
              fontWeight: 600,
              color: "#F5F0E8",
              marginBottom: "1.5rem",
            }}
          >
            {t.testimonials.ctaJoin}
          </p>
          <a
            href="#kontakt"
            style={{
              display: "inline-block",
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "0.7rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#C9A96E",
              textDecoration: "none",
              padding: "0.9rem 2.5rem",
              border: "1px solid rgba(201,169,110,0.5)",
              background: "transparent",
              transition: "all 0.3s ease",
              position: "relative",
              overflow: "hidden",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = "rgba(201,169,110,0.1)";
              el.style.borderColor = "#C9A96E";
              el.style.color = "#E8D5A3";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = "transparent";
              el.style.borderColor = "rgba(201,169,110,0.5)";
              el.style.color = "#C9A96E";
            }}
          >
            {t.process.ctaWrite}
          </a>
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
          background:
            "linear-gradient(90deg, transparent, rgba(201,169,110,0.2), transparent)",
        }}
      />
    </section>
  );
}
