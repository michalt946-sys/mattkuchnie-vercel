import { useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface GalleryItem {
  src: string;
  alt: string;
  badge?: string;
  label?: string;
}

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: GalleryLightboxProps) {
  const isOpen = activeIndex !== null;
  const item = activeIndex !== null ? items[activeIndex] : null;
  const total = items.length;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    },
    [isOpen, onClose, onPrev, onNext]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && item && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(4, 4, 4, 0.96)",
            backdropFilter: "blur(12px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Counter */}
          <div
            style={{
              position: "absolute",
              top: "1.5rem",
              left: "50%",
              transform: "translateX(-50%)",
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "0.6rem",
              fontWeight: 500,
              letterSpacing: "0.25em",
              color: "rgba(201,169,110,0.7)",
              textTransform: "uppercase",
            }}
          >
            {(activeIndex ?? 0) + 1} / {total}
          </div>

          {/* Close button */}
          <button
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            aria-label="Zamknij"
            style={{
              position: "absolute",
              top: "1.25rem",
              right: "1.5rem",
              width: "42px",
              height: "42px",
              border: "1px solid rgba(201,169,110,0.3)",
              borderRadius: "50%",
              background: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(240,235,224,0.7)",
              cursor: "pointer",
              transition: "all 0.25s ease",
              zIndex: 10,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#C9A96E";
              e.currentTarget.style.color = "#C9A96E";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(201,169,110,0.3)";
              e.currentTarget.style.color = "rgba(240,235,224,0.7)";
            }}
          >
            <X size={16} />
          </button>

          {/* Prev button */}
          <button
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            aria-label="Poprzednie zdjęcie"
            style={{
              position: "absolute",
              left: "1.5rem",
              top: "50%",
              transform: "translateY(-50%)",
              width: "48px",
              height: "48px",
              border: "1px solid rgba(201,169,110,0.25)",
              background: "rgba(8,8,8,0.6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(240,235,224,0.75)",
              cursor: "pointer",
              transition: "all 0.25s ease",
              zIndex: 10,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#C9A96E";
              e.currentTarget.style.color = "#C9A96E";
              e.currentTarget.style.background = "rgba(201,169,110,0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(201,169,110,0.25)";
              e.currentTarget.style.color = "rgba(240,235,224,0.75)";
              e.currentTarget.style.background = "rgba(8,8,8,0.6)";
            }}
          >
            <ChevronLeft size={20} />
          </button>

          {/* Next button */}
          <button
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            aria-label="Następne zdjęcie"
            style={{
              position: "absolute",
              right: "1.5rem",
              top: "50%",
              transform: "translateY(-50%)",
              width: "48px",
              height: "48px",
              border: "1px solid rgba(201,169,110,0.25)",
              background: "rgba(8,8,8,0.6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(240,235,224,0.75)",
              cursor: "pointer",
              transition: "all 0.25s ease",
              zIndex: 10,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#C9A96E";
              e.currentTarget.style.color = "#C9A96E";
              e.currentTarget.style.background = "rgba(201,169,110,0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(201,169,110,0.25)";
              e.currentTarget.style.color = "rgba(240,235,224,0.75)";
              e.currentTarget.style.background = "rgba(8,8,8,0.6)";
            }}
          >
            <ChevronRight size={20} />
          </button>

          {/* Image container */}
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              maxWidth: "min(90vw, 1200px)",
              maxHeight: "80vh",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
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
                  padding: "0.3rem 0.75rem",
                  backdropFilter: "blur(8px)",
                  border: item.badge === "Realizacja" ? "none" : "1px solid rgba(201,169,110,0.3)",
                  zIndex: 5,
                }}
              >
                {item.badge}
              </div>
            )}

            <img
              src={item.src}
              alt={item.alt}
              style={{
                maxWidth: "100%",
                maxHeight: "75vh",
                objectFit: "contain",
                display: "block",
                boxShadow: "0 32px 80px rgba(0,0,0,0.8)",
              }}
            />

            {/* Caption */}
            {(item.label || item.alt) && (
              <div
                style={{
                  marginTop: "1.25rem",
                  textAlign: "center",
                }}
              >
                {item.label && (
                  <p
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: "0.6rem",
                      fontWeight: 500,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "#C9A96E",
                      margin: 0,
                    }}
                  >
                    {item.label}
                  </p>
                )}
                {!item.label && (
                  <p
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "1rem",
                      fontStyle: "italic",
                      color: "rgba(240,235,224,0.55)",
                      margin: 0,
                    }}
                  >
                    {item.alt}
                  </p>
                )}
              </div>
            )}
          </motion.div>

          {/* Thumbnail strip */}
          <div
            style={{
              position: "absolute",
              bottom: "1.5rem",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              gap: "0.5rem",
              alignItems: "center",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {items.map((thumb, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  // navigate to index via onPrev/onNext chain — simpler: expose onGoTo
                  // We'll use a data attribute trick via custom event
                  const event = new CustomEvent("lightbox-goto", { detail: idx });
                  window.dispatchEvent(event);
                }}
                style={{
                  width: idx === activeIndex ? "40px" : "28px",
                  height: "28px",
                  padding: 0,
                  border: idx === activeIndex
                    ? "1.5px solid #C9A96E"
                    : "1px solid rgba(201,169,110,0.2)",
                  background: "none",
                  cursor: "pointer",
                  overflow: "hidden",
                  transition: "all 0.25s ease",
                  opacity: idx === activeIndex ? 1 : 0.55,
                  flexShrink: 0,
                }}
              >
                <img
                  src={thumb.src}
                  alt={thumb.alt}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
