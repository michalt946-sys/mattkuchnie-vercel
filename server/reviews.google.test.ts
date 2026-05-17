/**
 * Test: reviews.getGoogle tRPC endpoint
 * Verifies that the endpoint returns the expected shape (rating, total, reviews array)
 * when the Maps API is unavailable (fallback values) and when it succeeds.
 */
import { describe, it, expect, vi, beforeEach } from "vitest";

// ─── Mock the Maps makeRequest helper ────────────────────────────────────────
vi.mock("./_core/map", () => ({
  makeRequest: vi.fn(),
}));

import { makeRequest } from "./_core/map";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Minimal context (no auth needed for publicProcedure)
const ctx: TrpcContext = {
  user: null,
  req: { protocol: "https", headers: {} } as TrpcContext["req"],
  res: {} as TrpcContext["res"],
};

describe("reviews.getGoogle", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns fallback values when Maps API finds no place", async () => {
    (makeRequest as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      status: "ZERO_RESULTS",
      results: [],
    });

    const caller = appRouter.createCaller(ctx);
    const result = await caller.reviews.getGoogle();

    expect(result).toMatchObject({
      reviews: [],
      rating: 4.4,
      total: 7,
      placeId: null,
    });
  });

  it("returns reviews when Maps API succeeds", async () => {
    // First call: textsearch → returns place_id
    (makeRequest as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      status: "OK",
      results: [{ place_id: "ChIJtest123" }],
    });

    // Second call: place details → returns reviews
    (makeRequest as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      status: "OK",
      result: {
        rating: 4.5,
        user_ratings_total: 10,
        reviews: [
          {
            author_name: "Jan Kowalski",
            rating: 5,
            text: "Świetna kuchnia!",
            time: 1700000000,
          },
        ],
      },
    });

    const caller = appRouter.createCaller(ctx);
    const result = await caller.reviews.getGoogle();

    expect(result.rating).toBe(4.5);
    expect(result.total).toBe(10);
    expect(result.reviews).toHaveLength(1);
    expect(result.reviews[0]).toMatchObject({
      author: "Jan Kowalski",
      rating: 5,
      text: "Świetna kuchnia!",
    });
  });

  it("returns fallback when place details API returns non-OK status", async () => {
    // First call: textsearch → returns place_id
    (makeRequest as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      status: "OK",
      results: [{ place_id: "ChIJtest456" }],
    });

    // Second call: place details → API error
    (makeRequest as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      status: "REQUEST_DENIED",
      result: {},
    });

    const caller = appRouter.createCaller(ctx);
    const result = await caller.reviews.getGoogle();

    expect(result.reviews).toEqual([]);
    expect(result.rating).toBe(4.4);
    expect(result.total).toBe(7);
  });
});
