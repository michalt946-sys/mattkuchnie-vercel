/**
 * useCountUp — hook animujący licznik od 0 do wartości docelowej
 * Uruchamia się gdy element wchodzi w viewport (IntersectionObserver)
 * Używa easing easeOutExpo dla naturalnego, luksusowego efektu
 */

import { useEffect, useRef, useState } from "react";

interface UseCountUpOptions {
  end: number;
  duration?: number;   // ms, domyślnie 2000
  delay?: number;      // ms opóźnienia startu, domyślnie 0
  startOnView?: boolean; // uruchom przy wejściu w viewport, domyślnie true
}

// Easing easeOutExpo — szybki start, miękkie zatrzymanie
function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

export function useCountUp(
  ref: React.RefObject<Element | null>,
  { end, duration = 2000, delay = 0, startOnView = true }: UseCountUpOptions
) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  const startAnimation = () => {
    if (hasStarted) return;
    setHasStarted(true);

    const run = (timestamp: number) => {
      if (startTimeRef.current === null) {
        startTimeRef.current = timestamp;
      }
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutExpo(progress);
      const current = Math.round(easedProgress * end);

      setCount(current);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(run);
      } else {
        setCount(end);
      }
    };

    if (delay > 0) {
      setTimeout(() => {
        rafRef.current = requestAnimationFrame(run);
      }, delay);
    } else {
      rafRef.current = requestAnimationFrame(run);
    }
  };

  useEffect(() => {
    if (!startOnView) {
      startAnimation();
      return;
    }

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startAnimation();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, end, duration, delay, startOnView]);

  return count;
}
