import { useEffect, useCallback, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface ProjectImage {
  src: string;
  alt: string;
  type: "Wizualizacja" | "Realizacja";
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  images: ProjectImage[];
}

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const isOpen = project !== null;
  const images = project?.images ?? [];
  const total = images.length;

  // Reset to first image when project changes
  useEffect(() => {
    if (project) setActiveIndex(0);
  }, [project?.id]);

  const prev = useCallback(() => setActiveIndex((i) => (i - 1 + total) % total), [total]);
  const next = useCallback(() => setActiveIndex((i) => (i + 1) % total), [total]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    },
    [isOpen, onClose, prev, next]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const activeImage = images[activeIndex];

  return (
    <AnimatePresence>
      {isOpen && project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(0,0,0,0.95)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "1.5rem",
          }}
        >
          <motion.div
            key="project-modal-content"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "900px",
              display: "flex",
              flexDirection: "column",
              gap: "1.25rem",
            }}
          >
            {/* Header */}
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
              <div>
                <p style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "0.6rem",
                  fontWeight: 600,
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "#C9A96E",
                  marginBottom: "0.3rem",
                }}>
                  Projekt
                </p>
                <h3 style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(1.4rem, 3vw, 2rem)",
                  fontWeight: 600,
                  color: "#F0EBE0",
                  lineHeight: 1.1,
                  margin: 0,
                }}>
                  {project.title}
                </h3>
                <p style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "0.65rem",
                  color: "rgba(240,235,224,0.5)",
                  marginTop: "0.25rem",
                  letterSpacing: "0.1em",
                }}>
                  {project.subtitle}
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label="Zamknij"
                style={{
                  width: "40px",
                  height: "40px",
                  border: "1px solid rgba(201,169,110,0.3)",
                  borderRadius: "50%",
                  background: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "rgba(240,235,224,0.7)",
                  cursor: "pointer",
                  flexShrink: 0,
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C9A96E"; e.currentTarget.style.color = "#C9A96E"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,169,110,0.3)"; e.currentTarget.style.color = "rgba(240,235,224,0.7)"; }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Main image */}
            <div style={{ position: "relative", width: "100%", aspectRatio: "16/9", overflow: "hidden", background: "#111" }}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeIndex}
                  src={activeImage?.src}
                  alt={activeImage?.alt}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </AnimatePresence>

              {/* Type badge */}
              {activeImage && (
                <div style={{
                  position: "absolute",
                  top: "1rem",
                  left: "1rem",
                  background: activeImage.type === "Realizacja"
                    ? "linear-gradient(135deg, #C9A96E 0%, #E8C97A 100%)"
                    : "rgba(8,8,8,0.8)",
                  color: activeImage.type === "Realizacja" ? "#080808" : "rgba(201,169,110,0.95)",
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "0.6rem",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  padding: "0.35rem 0.85rem",
                  border: activeImage.type === "Realizacja" ? "none" : "1px solid rgba(201,169,110,0.4)",
                  backdropFilter: "blur(8px)",
                }}>
                  {activeImage.type}
                </div>
              )}

              {/* Counter */}
              <div style={{
                position: "absolute",
                top: "1rem",
                right: "1rem",
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "0.6rem",
                fontWeight: 500,
                letterSpacing: "0.15em",
                color: "rgba(240,235,224,0.6)",
                background: "rgba(0,0,0,0.6)",
                padding: "0.3rem 0.7rem",
                backdropFilter: "blur(8px)",
              }}>
                {activeIndex + 1} / {total}
              </div>

              {/* Prev/Next arrows */}
              {total > 1 && (
                <>
                  <button
                    onClick={prev}
                    aria-label="Poprzednie zdjęcie"
                    style={{
                      position: "absolute",
                      left: "1rem",
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: "44px",
                      height: "44px",
                      border: "1px solid rgba(201,169,110,0.4)",
                      borderRadius: "50%",
                      background: "rgba(0,0,0,0.6)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#C9A96E",
                      cursor: "pointer",
                      backdropFilter: "blur(8px)",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(201,169,110,0.2)"; e.currentTarget.style.borderColor = "#C9A96E"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(0,0,0,0.6)"; e.currentTarget.style.borderColor = "rgba(201,169,110,0.4)"; }}
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={next}
                    aria-label="Następne zdjęcie"
                    style={{
                      position: "absolute",
                      right: "1rem",
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: "44px",
                      height: "44px",
                      border: "1px solid rgba(201,169,110,0.4)",
                      borderRadius: "50%",
                      background: "rgba(0,0,0,0.6)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#C9A96E",
                      cursor: "pointer",
                      backdropFilter: "blur(8px)",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(201,169,110,0.2)"; e.currentTarget.style.borderColor = "#C9A96E"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(0,0,0,0.6)"; e.currentTarget.style.borderColor = "rgba(201,169,110,0.4)"; }}
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail strip */}
            {total > 1 && (
              <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center" }}>
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Zdjęcie ${i + 1}: ${img.type}`}
                    style={{
                      width: "80px",
                      height: "56px",
                      border: i === activeIndex
                        ? "2px solid #C9A96E"
                        : "2px solid rgba(201,169,110,0.2)",
                      borderRadius: "2px",
                      overflow: "hidden",
                      cursor: "pointer",
                      padding: 0,
                      background: "none",
                      opacity: i === activeIndex ? 1 : 0.55,
                      transition: "all 0.3s ease",
                      position: "relative",
                      flexShrink: 0,
                    }}
                    onMouseEnter={(e) => { if (i !== activeIndex) e.currentTarget.style.opacity = "0.85"; }}
                    onMouseLeave={(e) => { if (i !== activeIndex) e.currentTarget.style.opacity = "0.55"; }}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                    {/* Type label on thumbnail */}
                    <div style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background: "rgba(0,0,0,0.7)",
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: "0.4rem",
                      fontWeight: 600,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: img.type === "Realizacja" ? "#C9A96E" : "rgba(240,235,224,0.7)",
                      textAlign: "center",
                      padding: "0.15rem 0",
                    }}>
                      {img.type}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
