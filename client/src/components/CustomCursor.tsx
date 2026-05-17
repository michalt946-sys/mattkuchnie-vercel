/**
 * CustomCursor — Złoty kursor z efektem glow
 * Design: Złoty Atelier — mały punkt + duża aureola z opóźnieniem
 * Zachowanie: hover na linkach/przyciskach → powiększenie + zmiana trybu
 * Tylko desktop (ukryty na touch devices)
 */

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Smooth ring position using requestAnimationFrame
  const ringPos = useRef({ x: 0, y: 0 });
  const targetPos = useRef({ x: 0, y: 0 });
  const rafId = useRef<number>(0);

  useEffect(() => {
    // Don't show on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Hide default cursor globally
    document.documentElement.style.cursor = "none";

    const onMouseMove = (e: MouseEvent) => {
      targetPos.current = { x: e.clientX, y: e.clientY };

      // Dot follows instantly
      dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;

      if (!isVisible) setIsVisible(true);
    };

    const onMouseEnter = () => setIsVisible(true);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);

    // Detect hoverable elements
    const addHoverListeners = () => {
      const hoverables = document.querySelectorAll(
        "a, button, [role='button'], input, textarea, select, label, [data-cursor='hover']"
      );
      hoverables.forEach((el) => {
        el.addEventListener("mouseenter", () => setIsHovering(true));
        el.addEventListener("mouseleave", () => setIsHovering(false));
      });
    };

    // Smooth ring animation loop
    const animateRing = () => {
      const ease = 0.12;
      ringPos.current.x += (targetPos.current.x - ringPos.current.x) * ease;
      ringPos.current.y += (targetPos.current.y - ringPos.current.y) * ease;

      ring.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px) translate(-50%, -50%)`;

      rafId.current = requestAnimationFrame(animateRing);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseenter", onMouseEnter);
    window.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);

    addHoverListeners();
    rafId.current = requestAnimationFrame(animateRing);

    // Re-attach hover listeners when DOM changes (e.g. gallery filter)
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.documentElement.style.cursor = "";
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseenter", onMouseEnter);
      window.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      cancelAnimationFrame(rafId.current);
      observer.disconnect();
    };
  }, []);

  // Don't render on touch devices
  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  return (
    <>
      {/* Inner dot — follows instantly */}
      <div
        ref={dotRef}
        aria-hidden
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 99999,
          pointerEvents: "none",
          width: isHovering ? "8px" : "6px",
          height: isHovering ? "8px" : "6px",
          borderRadius: "50%",
          background: isHovering
            ? "rgba(201,169,110,1)"
            : "rgba(201,169,110,0.95)",
          boxShadow: isHovering
            ? "0 0 12px 4px rgba(201,169,110,0.8), 0 0 24px 8px rgba(201,169,110,0.4)"
            : "0 0 6px 2px rgba(201,169,110,0.6)",
          opacity: isVisible ? 1 : 0,
          transition: "width 0.25s ease, height 0.25s ease, opacity 0.3s ease, box-shadow 0.25s ease",
          willChange: "transform",
        }}
      />

      {/* Outer ring — follows with eased lag */}
      <div
        ref={ringRef}
        aria-hidden
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 99998,
          pointerEvents: "none",
          width: isHovering ? "52px" : isClicking ? "28px" : "36px",
          height: isHovering ? "52px" : isClicking ? "28px" : "36px",
          borderRadius: "50%",
          border: isHovering
            ? "1px solid rgba(201,169,110,0.9)"
            : "1px solid rgba(201,169,110,0.45)",
          background: isHovering
            ? "rgba(201,169,110,0.06)"
            : "transparent",
          boxShadow: isHovering
            ? "0 0 20px 6px rgba(201,169,110,0.15), inset 0 0 12px 2px rgba(201,169,110,0.08)"
            : "0 0 10px 2px rgba(201,169,110,0.08)",
          opacity: isVisible ? 1 : 0,
          transition:
            "width 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94), height 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.3s ease, border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease",
          willChange: "transform",
        }}
      />
    </>
  );
}
