const ISO_3_TO_2 = {
  ENG: "EN", KOR: "KO", SPA: "ES", FRA: "FR", FRE: "FR",
  JPN: "JA", DEU: "DE", GER: "DE", ITA: "IT", POR: "PT",
  HIN: "HI", TEL: "TE", TAM: "TA", ZHO: "ZH", CHI: "ZH",
  SWE: "SV", NOR: "NO", NOB: "NO", NNO: "NO", DAN: "DA",
  TUR: "TR", POL: "PL", RUS: "RU", ARA: "AR", CES: "CS",
  CZE: "CS", FIN: "FI", ELL: "EL", GRE: "EL", HEB: "HE",
  HRV: "HR", HUN: "HU", IND: "ID", MSA: "MS", NLD: "NL",
  DUT: "NL", RON: "RO", RUM: "RO", THA: "TH", VIE: "VI",
  FIL: "TL", TGL: "TL", UKR: "UK", UND: "UN"
};

function toTwoLetterCode(raw) {
  if (!raw) return "";
  const clean = String(raw).trim().toUpperCase();
  if (clean.length === 2) return clean;
  return ISO_3_TO_2[clean] || clean;
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);

  if (request.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders() });
  }

const query = (url.searchParams.get("q") || "").trim();
const country = (url.searchParams.get("country") || "us").toLowerCase();
const lang = (url.searchParams.get("lang") || "").trim().toLowerCase();
const rawType = (url.searchParams.get("type") || "").trim().toLowerCase();
const showType = rawType === "movie" || rawType === "series" ? rawType : "";
const isRaw = url.searchParams.get("raw") === "1";

const cache = caches.default;
const cacheKey = new Request(url.toString(), request);
if (!isRaw) {
  const cached = await cache.match(cacheKey);
  if (cached) return cached;
}

const baseUrl = "https://api.movieofthenight.com/v4";
const langParam = lang ? `&show_original_language=${encodeURIComponent(lang)}` : "";
const typeParam = showType ? `&show_type=${encodeURIComponent(showType)}` : "";

const apiUrl = query
  ? `${baseUrl}/shows/search/title?title=${encodeURIComponent(query)}&country=${country}${typeParam}&output_language=en`
  : `${baseUrl}/shows/search/filters?catalogs=netflix&country=${country}&order_by=popularity_1year&output_language=en${langParam}${typeParam}`;

  const cache = caches.default;
  const cacheKey = new Request(url.toString(), request);
  if (!isRaw) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  const baseUrl = "https://api.movieofthenight.com/v4";
  const langParam = lang ? `&show_original_language=${encodeURIComponent(lang)}` : "";
  const apiUrl = query
    ? `${baseUrl}/shows/search/title?title=${encodeURIComponent(query)}&country=${country}&show_type=series&output_language=en`
    : `${baseUrl}/shows/search/filters?catalogs=netflix&country=${country}&order_by=popularity_1year&output_language=en${langParam}`;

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

    if (isRaw) {
      return jsonResponse({
        keys: Object.keys(items[0] || {}),
        first: items[0] || null
      });
    }

    const normalized = items.map((show) => normalizeShow(show, country, lang));
    const enriched = await enrichWithTmdb(normalized, env);

    const response = jsonResponse({ shows: enriched }, 200, {
      "Cache-Control": "public, max-age=43200"
    });

    context.waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  } catch (err) {
    return jsonResponse({ error: err.message }, 500);
  }
}

function normalizeShow(show, country = "us", requestedLang = "") {
  const options =
    show.streamingOptions?.[country] ||
    show.streamingOptions?.us ||
    [];
  const netflix = options.find((opt) => opt.service?.id === "netflix");

  const audioSet = new Set();
  const subSet = new Set();

  if (netflix) {
    (netflix.audios || []).forEach((a) => {
      if (a.language) audioSet.add(toTwoLetterCode(a.language));
    });
    (netflix.subtitles || []).forEach((s) => {
      if (s.locale?.language) {
        const code = toTwoLetterCode(s.locale.language);
        subSet.add(s.closedCaptions ? `${code} (CC)` : code);
      }
    });
  }

  const rawLang =
    show.originalLanguage ||
    show.original_language ||
    (Array.isArray(show.originalLanguages) ? show.originalLanguages[0] : "") ||
    show.language ||
    requestedLang ||
    "";

  const normalizedLang = toTwoLetterCode(rawLang);

  return {
    id: show.id,
    title: show.title,
    type: show.showType === "movie" ? "Movie" : "Series",
    year: show.releaseYear || show.firstAirYear || "",
    originalLanguage: normalizedLang || "UNKNOWN",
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

async function fetchTmdbOriginalLanguage(show, tmdbToken) {
  if (!tmdbToken || !show.title) return "UNKNOWN";

  const isMovie = show.type === "Movie";
  const endpoint = isMovie ? "movie" : "tv";
  const yearParam = show.year
    ? isMovie
      ? `&year=${encodeURIComponent(show.year)}`
      : `&first_air_date_year=${encodeURIComponent(show.year)}`
    : "";

  const tmdbUrl = `https://api.themoviedb.org/3/search/${endpoint}?query=${encodeURIComponent(
    show.title
  )}${yearParam}&include_adult=false&language=en-US&page=1`;

  try {
    const res = await fetch(tmdbUrl, {
      headers: {
        Authorization: `Bearer ${tmdbToken}`,
        accept: "application/json"
      }
    });
    if (!res.ok) return "UNKNOWN";

    const data = await res.json();
    const match = data.results?.[0];
    return match?.original_language
      ? String(match.original_language).toUpperCase()
      : "UNKNOWN";
  } catch {
    return "UNKNOWN";
  }
}

async function enrichWithTmdb(shows, env) {
  if (!env.TMDB_TOKEN) return shows;

  return Promise.all(
    shows.map(async (show) => {
      if (show.originalLanguage !== "UNKNOWN") return show;
      const lang = await fetchTmdbOriginalLanguage(show, env.TMDB_TOKEN);
      return { ...show, originalLanguage: lang };
    })
  );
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