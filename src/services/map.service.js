const buildStaticMapUrl = (baseUrl, apiKey, params) => {
  const url = new URL(baseUrl);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, value);
    }
  });
  url.searchParams.set("key", apiKey);
  return url.toString();
};

const fetchJson = async (url) => {
  if (typeof fetch !== "function") {
    throw new Error(
      "Global fetch is not available. Please run Node.js 18+ (or add a fetch polyfill)."
    );
  }

  const res = await fetch(url);
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Request failed: ${res.status} ${res.statusText} ${text}`);
  }
  return res.json();
};

const getStaticMapUrl = ({ apiKey, center, zoom, size = "600x400" }) => {
  return buildStaticMapUrl(
    "https://maps.googleapis.com/maps/api/staticmap",
    apiKey,
    { center, zoom, size }
  );
};

const reverseGeocode = async ({ apiKey, lat, lng }) => {
  const url = buildStaticMapUrl(
    "https://maps.googleapis.com/maps/api/geocode/json",
    apiKey,
    { latlng: `${lat},${lng}` }
  );
  return fetchJson(url);
};

module.exports = {
  getStaticMapUrl,
  reverseGeocode,
};
