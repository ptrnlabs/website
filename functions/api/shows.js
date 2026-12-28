export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);

  if (request.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders() });
  }

  const query = (url.searchParams.get("q") || "").trim();
  const country = url.searchParams.get("country") || "us";

  const cache = caches.default;
  const cacheKey = new Request(url.toString(), request);
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  const apiUrl = query
    ? `https://streaming-availability.p.rapidapi.com/shows/search/title?title=${encodeURIComponent(query)}&country=${country}&show_type=series&output_language=en`
    : `https://streaming-availability.p.rapidapi.com/shows/search/filters?catalogs=netflix&country=${country}&order_by=popularity_1year&output_language=en`;

  try {
    const apiRes = await fetch(apiUrl, {
      headers: {
        "X-RapidAPI-Key": env.RAPIDAPI_KEY,
        "X-RapidAPI-Host": "streaming-availability.p.rapidapi.com"
      }
    });

    if (!apiRes.ok) {
      return jsonResponse({ error: `Upstream API error: ${apiRes.status}` }, apiRes.status);
    }

    const raw = await apiRes.json();
    const items = Array.isArray(raw) ? raw : (raw.shows || []);
    const normalized = items.map(normalizeShow);

    const response = jsonResponse({ shows: normalized }, 200, {
      "Cache-Control": "public, max-age=43200" // 12 hours
    });

    context.waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  } catch (err) {
    return jsonResponse({ error: err.message }, 500);
  }
}

function normalizeShow(show) {
  const netflix = show.streamingOptions?.us?.find(
    (opt) => opt.service?.id === "netflix"
  );

  const audioSet = new Set();
  const subSet = new Set();

  if (netflix) {
    (netflix.audios || []).forEach((a) => {
      if (a.language) audioSet.add(a.language.toUpperCase());
    });
    (netflix.subtitles || []).forEach((s) => {
      if (s.locale?.language) {
        subSet.add(
          s.closedCaptions
            ? `${s.locale.language.toUpperCase()} (CC)`
            : s.locale.language.toUpperCase()
        );
      }
    });
  }

  return {
    id: show.id,
    title: show.title,
    type: show.showType === "movie" ? "Movie" : "Series",
    year: show.releaseYear || show.firstAirYear || "",
    originalLanguage: (show.originalLanguage || "unknown").toUpperCase(),
    dubs: Array.from(audioSet),
    subtitles: Array.from(subSet),
    genres: (show.genres || []).map((g) => g.name),
    rating: show.rating ? (show.rating / 10).toFixed(1) : null,
    overview: show.overview || "",
    backdrop:
      show.imageSet?.horizontalBackdrop?.w720 ||
      show.imageSet?.horizontalBackdrop?.w480 ||
      show.imageSet?.verticalPoster?.w480 ||
      "",
    link: netflix?.link || ""
  };
}

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
}

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders(),
      ...extraHeaders
    }
  });
}
export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);

  if (request.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders() });
  }

  const query = (url.searchParams.get("q") || "").trim();
  const country = url.searchParams.get("country") || "us";

  const cache = caches.default;
  const cacheKey = new Request(url.toString(), request);
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  const baseUrl = "https://api.movieofthenight.com/v4";
  const apiUrl = query
    ? `${baseUrl}/shows/search/title?title=${encodeURIComponent(query)}&country=${country}&show_type=series&output_language=en`
    : `${baseUrl}/shows/search/filters?catalogs=netflix&country=${country}&order_by=popularity_1year&output_language=en`;

  try {
    const apiRes = await fetch(apiUrl, {
      headers: {
        "X-API-Key": env.MOTN_API_KEY
      }
    });

    if (!apiRes.ok) {
      return jsonResponse({ error: `Upstream API error: ${apiRes.status}` }, apiRes.status);
    }

    const raw = await apiRes.json();
    const items = Array.isArray(raw) ? raw : (raw.shows || []);
    const normalized = items.map(normalizeShow);

    const response = jsonResponse({ shows: normalized }, 200, {
      "Cache-Control": "public, max-age=43200" // 12 hours
    });

    context.waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  } catch (err) {
    return jsonResponse({ error: err.message }, 500);
  }
}

function normalizeShow(show) {
  const netflix = show.streamingOptions?.us?.find(
    (opt) => opt.service?.id === "netflix"
  );

  const audioSet = new Set();
  const subSet = new Set();

  if (netflix) {
    (netflix.audios || []).forEach((a) => {
      if (a.language) audioSet.add(a.language.toUpperCase());
    });
    (netflix.subtitles || []).forEach((s) => {
      if (s.locale?.language) {
        subSet.add(
          s.closedCaptions
            ? `${s.locale.language.toUpperCase()} (CC)`
            : s.locale.language.toUpperCase()
        );
      }
    });
  }

  return {
    id: show.id,
    title: show.title,
    type: show.showType === "movie" ? "Movie" : "Series",
    year: show.releaseYear || show.firstAirYear || "",
    originalLanguage: (show.originalLanguage || "unknown").toUpperCase(),
    dubs: Array.from(audioSet),
    subtitles: Array.from(subSet),
    genres: (show.genres || []).map((g) => g.name),
    rating: show.rating ? (show.rating / 10).toFixed(1) : null,
    overview: show.overview || "",
    backdrop:
      show.imageSet?.horizontalBackdrop?.w720 ||
      show.imageSet?.horizontalBackdrop?.w480 ||
      show.imageSet?.verticalPoster?.w480 ||
      "",
    link: netflix?.link || ""
  };
}

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
}

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders(),
      ...extraHeaders
    }
  });
}