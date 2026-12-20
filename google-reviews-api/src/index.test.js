import assert from "node:assert/strict";
import { test } from "node:test";
import worker from "./index.js";

const credentials = {
  GOOGLE_CLIENT_ID: "client-id",
  GOOGLE_CLIENT_SECRET: "client-secret",
  GOOGLE_REFRESH_TOKEN: "refresh-token",
  GOOGLE_ACCOUNT_ID: "account-id",
  GOOGLE_LOCATION_ID: "location-id"
};

test("OPTIONS allows the reviews API preflight", async function () {
  const response = await worker.fetch(
    new Request("https://reviews.example/api/reviews", { method: "OPTIONS" }),
    {}
  );

  assert.equal(response.status, 204);
  assert.equal(response.headers.get("Access-Control-Allow-Origin"), "*");
});

test("returns a setup error when Google credentials are missing", async function () {
  const response = await worker.fetch(
    new Request("https://reviews.example/api/reviews"),
    {}
  );

  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), {
    error: "Google Business Profile integration is not configured"
  });
});

test("refreshes OAuth and gathers every page of Google reviews", async function () {
  const originalFetch = globalThis.fetch;
  const requestedPages = [];
  globalThis.fetch = async function (input, init) {
    const url = new URL(input instanceof Request ? input.url : input);
    if (url.href === "https://oauth2.googleapis.com/token") {
      assert.equal(init.method, "POST");
      assert.match(init.body, /grant_type=refresh_token/);
      return Response.json({ access_token: "access-token" });
    }

    requestedPages.push(url.searchParams.get("pageToken") || "first");
    assert.equal(url.pathname, "/v4/accounts/account-id/locations/location-id/reviews");
    assert.equal(new Headers(init.headers).get("Authorization"), "Bearer access-token");

    if (!url.searchParams.has("pageToken")) {
      return Response.json({
        averageRating: 4.9,
        totalReviewCount: 2,
        reviews: [{
          starRating: "FIVE",
          comment: "Excelente atención.",
          createTime: "2026-12-01T10:00:00Z",
          reviewer: { displayName: "Ana", isAnonymous: false }
        }],
        nextPageToken: "page-two"
      });
    }

    return Response.json({
      reviews: [{
        starRating: "FOUR",
        comment: "",
        updateTime: "2026-12-02T10:00:00Z",
        reviewer: { isAnonymous: true }
      }]
    });
  };

  try {
    const response = await worker.fetch(
      new Request("https://reviews.example/api/reviews"),
      credentials
    );
    const payload = await response.json();

    assert.equal(response.status, 200);
    assert.equal(response.headers.get("Cache-Control"), "public, max-age=900");
    assert.equal(payload.averageRating, 4.9);
    assert.equal(payload.totalReviewCount, 2);
    assert.deepEqual(requestedPages, ["first", "page-two"]);
    assert.deepEqual(payload.reviews, [
      { name: "Ana", text: "Excelente atención.", rating: 5, date: "2026-12-01T10:00:00Z" },
      { name: "Viajero de Google", text: "", rating: 4, date: "2026-12-02T10:00:00Z" }
    ]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
