/**
 * analytics.ts — centralny moduł zdarzeń Google Analytics 4
 *
 * Wszystkie zdarzenia GA4 są definiowane tutaj, aby zachować spójność
 * nazewnictwa i ułatwić późniejszą konfigurację raportów w GA4.
 *
 * Zdarzenia śledzące ścieżkę do formularza kontaktowego:
 *  1. cta_click          — kliknięcie dowolnego przycisku CTA
 *  2. scroll_to_contact  — przewinięcie do sekcji #kontakt
 *  3. phone_click        — kliknięcie numeru telefonu
 *  4. faq_open           — otwarcie pytania w sekcji FAQ
 *  5. gallery_view       — otwarcie galerii zdjęć
 *  6. generate_lead      — wysłanie formularza kontaktowego (konwersja)
 */

type GtagFn = (...args: unknown[]) => void;

function gtag(...args: unknown[]): void {
  const w = window as unknown as { gtag?: GtagFn; dataLayer?: unknown[] };
  if (typeof w.gtag === "function") {
    w.gtag(...args);
  }
}

/** Kliknięcie przycisku CTA (np. "Umów konsultację", "Napisz do nas") */
export function trackCtaClick(label: string, section: string): void {
  gtag("event", "cta_click", {
    event_category: "engagement",
    event_label: label,
    section,
  });
}

/** Przewinięcie strony do sekcji #kontakt */
export function trackScrollToContact(): void {
  gtag("event", "scroll_to_contact", {
    event_category: "navigation",
    event_label: "sekcja_kontakt",
  });
}

/** Kliknięcie numeru telefonu */
export function trackPhoneClick(phone: string): void {
  gtag("event", "phone_click", {
    event_category: "contact",
    event_label: phone,
  });
}

/** Kliknięcie adresu e-mail */
export function trackEmailClick(email: string): void {
  gtag("event", "email_click", {
    event_category: "contact",
    event_label: email,
  });
}

/** Otwarcie pytania w sekcji FAQ */
export function trackFaqOpen(question: string): void {
  gtag("event", "faq_open", {
    event_category: "engagement",
    event_label: question,
  });
}

/** Otwarcie/przeglądanie galerii zdjęć */
export function trackGalleryView(imageIndex: number): void {
  gtag("event", "gallery_view", {
    event_category: "engagement",
    event_label: `zdjecie_${imageIndex + 1}`,
  });
}

/** Wysłanie formularza kontaktowego — zdarzenie konwersji */
export function trackLeadGenerated(): void {
  gtag("event", "generate_lead", {
    event_category: "contact",
    event_label: "formularz_kontaktowy",
    value: 1,
  });
}

/** Kliknięcie linku do social media */
export function trackSocialClick(platform: string): void {
  gtag("event", "social_click", {
    event_category: "engagement",
    event_label: platform,
  });
}
