const ASTRONAUT_API_URL = "http://api.open-notify.org/astros.json";

export async function fetchAstronauts() {
  let response;

  try {
    response = await fetch(ASTRONAUT_API_URL);
  } catch {
    throw new Error(
      "Unable to fetch astronaut data. The public Open Notify astronaut API is not reachable from this browser right now."
    );
  }

  if (!response.ok) {
    throw new Error(
      "Unable to fetch astronaut data. The public Open Notify astronaut API returned an error."
    );
  }

  const data = await response.json();

  if (data.message !== "success") {
    throw new Error("Astronaut API returned an unexpected response");
  }

  return {
    total: data.number,
    people: data.people || []
  };
}
