const REVERSE_GEO_URL = "https://nominatim.openstreetmap.org/reverse";

export async function fetchLocationName(lat, lng) {
  const url = new URL(REVERSE_GEO_URL);
  url.searchParams.set("format", "jsonv2");
  url.searchParams.set("lat", lat);
  url.searchParams.set("lon", lng);
  url.searchParams.set("zoom", "5");

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error("Unable to find nearby location");
  }

  const data = await response.json();

  return (
    data.address?.city ||
    data.address?.town ||
    data.address?.state ||
    data.address?.country ||
    data.display_name ||
    "Over ocean / remote area"
  );
}
