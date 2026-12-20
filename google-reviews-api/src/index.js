const GOOGLE_REVIEWS_URL = "https://mybusiness.googleapis.com/v4/";
const GOOGLE_OAUTH_URL = "https://oauth2.googleapis.com/token";
const PAGE_SIZE = 50;
const MAX_PAGES = 100;
const RATINGS = Object.freeze({
  ONE: 1,
  TWO: 2,
  THREE: 3,
  FOUR: 4,
  FIVE: 5
});

function jsonResponse(body, status, cacheable) {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Cache-Control": cacheable ? "public, max-age=900" : "no-store"
  });

  if (status === 204) return new Response(null, { status, headers });
  return new Response(JSON.stringify(body), { status, headers });
}

function hasGoogleCredentials(env) {
  return [
    env.GOOGLE_CLIENT_ID,
    env.GOOGLE_CLIENT_SECRET,
    env.GOOGLE_REFRESH_TOKEN,
    env.GOOGLE_ACCOUNT_ID,
    env.GOOGLE_LOCATION_ID
  ].every(function (value) {
    return typeof value === "string" && value.trim().length > 0;
  });
}

async function getAccessToken(env) {
  const body = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID,
    client_secret: env.GOOGLE_CLIENT_SECRET,
    refresh_token: env.GOOGLE_REFRESH_TOKEN,
    grant_type: "refresh_token"
  });
  const response = await fetch(GOOGLE_OAUTH_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString()
  });

  if (!response.ok) {
    throw new Error("Google OAuth refresh failed with HTTP " + response.status);
  }

  const payload = await response.json();
  if (!payload || typeof payload.access_token !== "string" || !payload.access_token) {
    throw new Error("Google OAuth returned no access token");
  }

  return payload.access_token;
}

async function getAllReviews(env, accessToken) {
  const parent = "accounts/" + encodeURIComponent(env.GOOGLE_ACCOUNT_ID)
    + "/locations/" + encodeURIComponent(env.GOOGLE_LOCATION_ID);
  const reviews = [];
  let pageToken = "";
  let averageRating;
  let totalReviewCount;

  for (let pageNumber = 0; pageNumber < MAX_PAGES; pageNumber += 1) {
    const url = new URL(parent + "/reviews", GOOGLE_REVIEWS_URL);
    url.searchParams.set("pageSize", String(PAGE_SIZE));
    url.searchParams.set("orderBy", "updateTime desc");
    if (pageToken) url.searchParams.set("pageToken", pageToken);

    const response = await fetch(url, {
      headers: { Authorization: "Bearer " + accessToken }
    });
    if (!response.ok) {
      throw new Error("Google Business Profile returned HTTP " + response.status);
    }

    const payload = await response.json();
    if (!payload || (payload.reviews !== undefined && !Array.isArray(payload.reviews))) {
      throw new Error("Google Business Profile returned an invalid reviews response");
    }

    if (pageNumber === 0) {
      averageRating = payload.averageRating;
      totalReviewCount = payload.totalReviewCount;
    }

    (payload.reviews || []).forEach(function (review) {
      const rating = RATINGS[review.starRating];
      if (!rating) throw new Error("Google Business Profile returned an unsupported star rating");
      reviews.push({
        name: review.reviewer && !review.reviewer.isAnonymous
          ? review.reviewer.displayName || "Viajero de Google"
          : "Viajero de Google",
        text: typeof review.comment === "string" ? review.comment : "",
        rating,
        date: review.createTime || review.updateTime || ""
      });
    });

    pageToken = typeof payload.nextPageToken === "string" ? payload.nextPageToken : "";
    if (!pageToken) break;
    if (pageNumber === MAX_PAGES - 1) {
      throw new Error("Google Business Profile exceeded the supported review page limit");
    }
  }

  if (!Number.isFinite(averageRating) || !Number.isFinite(totalReviewCount)) {
    throw new Error("Google Business Profile omitted the review summary");
  }
  if (reviews.length !== totalReviewCount) {
    throw new Error("Google Business Profile returned an incomplete review list");
  }

  return { averageRating, totalReviewCount, reviews };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/reviews") {
      return jsonResponse({ error: "Not found" }, 404, false);
    }

    if (request.method === "OPTIONS") {
      return jsonResponse(null, 204, false);
    }
    if (request.method !== "GET") {
      return jsonResponse({ error: "Method not allowed" }, 405, false);
    }
    if (!hasGoogleCredentials(env)) {
      return jsonResponse({ error: "Google Business Profile integration is not configured" }, 503, false);
    }

    try {
      const accessToken = await getAccessToken(env);
      const result = await getAllReviews(env, accessToken);
      return jsonResponse(result, 200, true);
    } catch (error) {
      console.error(JSON.stringify({
        event: "google_reviews_fetch_failed",
        error: error instanceof Error ? error.message : "Unknown error"
      }));
      return jsonResponse({ error: "Unable to load Google reviews" }, 502, false);
    }
  }
};
