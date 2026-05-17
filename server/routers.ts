import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { notifyOwner } from "./_core/notification";
import { makeRequest, type PlaceDetailsResult, type PlacesSearchResult } from "./_core/map";
import { z } from "zod";
import nodemailer from "nodemailer";

// ─── Matt Kuchnie Place ID (Google Maps) ─────────────────────────────────────
// Resolved once and cached in memory for the lifetime of the process.
const MATT_KUCHNIE_PLACE_NAME = "Matt Kuchnie Na Wymiar";
const MATT_KUCHNIE_LOCATION = "52.2300302,21.0761778";
let cachedPlaceId: string | null = null;

async function getMattKuchniePlaceId(): Promise<string | null> {
  if (cachedPlaceId) return cachedPlaceId;
  try {
    const res = await makeRequest<PlacesSearchResult>(
      "/maps/api/place/textsearch/json",
      {
        query: MATT_KUCHNIE_PLACE_NAME,
        location: MATT_KUCHNIE_LOCATION,
        radius: 500,
        type: "store",
        language: "pl",
      }
    );
    if (res.status === "OK" && res.results.length > 0) {
      cachedPlaceId = res.results[0].place_id;
      return cachedPlaceId;
    }
  } catch (err) {
    console.warn("[GoogleReviews] Failed to resolve Place ID:", err);
  }
  return null;
}

// ─── Nodemailer transport (SMTP) ────────────────────────────────────────────
// Uses environment variables SMTP_HOST / SMTP_PORT / SMTP_USER / SMTP_PASS.
// Falls back to a no-op when variables are absent (dev / CI without SMTP).
function createTransport() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT ? parseInt(SMTP_PORT) : 587,
    secure: SMTP_PORT === "465",
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // ─── Google Reviews ────────────────────────────────────────────────────────
  reviews: router({
    getGoogle: publicProcedure.query(async () => {
      const placeId = await getMattKuchniePlaceId();
      if (!placeId) {
        return { reviews: [], rating: 4.4, total: 7, placeId: null };
      }
      try {
        const details = await makeRequest<PlaceDetailsResult>(
          "/maps/api/place/details/json",
          {
            place_id: placeId,
            fields: "name,rating,user_ratings_total,reviews",
            language: "pl",
            reviews_sort: "most_relevant",
          }
        );
        if (details.status !== "OK" || !details.result) {
          return { reviews: [], rating: 4.4, total: 7, placeId };
        }
        const r = details.result;
        return {
          placeId,
          rating: r.rating ?? 4.4,
          total: r.user_ratings_total ?? 7,
          reviews: (r.reviews ?? []).map(rev => ({
            author: rev.author_name,
            rating: rev.rating,
            text: rev.text,
            time: rev.time,
          })),
        };
      } catch (err) {
        console.warn("[GoogleReviews] Failed to fetch reviews:", err);
        return { reviews: [], rating: 4.4, total: 7, placeId };
      }
    }),
  }),

  // ─── Contact form ──────────────────────────────────────────────────────────
  contact: router({
    send: publicProcedure
      .input(
        z.object({
          phone: z.string().min(1, "Numer telefonu jest wymagany"),
          message: z.string().optional().default(""),
        })
      )
      .mutation(async ({ input }) => {
        const { phone, message } = input;
        const timestamp = new Date().toLocaleString("pl-PL", {
          timeZone: "Europe/Warsaw",
        });

        const emailContent = `
Nowe zapytanie z formularza kontaktowego — Matt Kuchnie
========================================================
Data:             ${timestamp}
Numer telefonu:   ${phone}

Wiadomość:
${message || "(brak wiadomości)"}

---
Wysłano ze strony mattkuchnie.com.pl
        `.trim();

        // 1. Powiadomienie przez Manus notifyOwner (zawsze próbujemy)
        try {
          await notifyOwner({
            title: `📞 Nowe zapytanie — ${phone}`,
            content: emailContent,
          });
        } catch (err) {
          console.warn("[Contact] notifyOwner failed:", err);
        }

        // 2. Wysyłka przez SMTP (jeśli skonfigurowany)
        const transport = createTransport();
        if (transport) {
          try {
            await transport.sendMail({
              from: `"Matt Kuchnie — Formularz" <${process.env.SMTP_USER}>`,
              to: "studio@mattkuchnie.com.pl",
              subject: `Nowe zapytanie z formularza — ${phone}`,
              text: emailContent,
              html: `<pre style="font-family:sans-serif;font-size:14px;line-height:1.6">${emailContent.replace(/\n/g, "<br>")}</pre>`,
            });
          } catch (err) {
            console.warn("[Contact] SMTP send failed:", err);
            // Nie rzucamy błędu — notifyOwner już zadziałał
          }
        }

        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
