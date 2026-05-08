const ISS_API_URL = "http://api.open-notify.org/iss-now.json";

export async function fetchISSPosition() {
  const response = await fetch(ISS_API_URL);

  if (!response.ok) {
    throw new Error("Unable to fetch ISS data");
  }

  const data = await response.json();

  if (data.message !== "success") {
    throw new Error("ISS API returned an unexpected response");
  }

  return {
    lat: Number(data.iss_position.latitude),
    lng: Number(data.iss_position.longitude),
    timestamp: data.timestamp
  };
}
