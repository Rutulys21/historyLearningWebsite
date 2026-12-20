/*
Http client - siunčia užklausas į backend. Iš esmės čia visas šablonas, kur suformuotas
URL, JSON body ir error apdorojamas
*/

//Backend serverio adresas + iš jo suformuojami API ir paveikslėlių URL "http://localhost:8080"
const BASE_URL = `http://${window.location.hostname}:8080`;
const API_URL = `${BASE_URL}/api`;

// Jeigu metodas nenurodytas, naudojamas GET. Perduotas body paverčiamas į JSON.
async function request(path, { method = "GET", body } = {}) {
  let response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers:
        body !== undefined ? { "Content-Type": "application/json" } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Nepavyko susisiekti su serveriu. Bandykite dar kartą.");
  }

  if (!response.ok) {
    let message = `Užklausa nepavyko ${response.status}`;

    // Backend grąžina ApiErrorResponse.
    const errorResponse = await response.json().catch(() => null);

    if (errorResponse?.message) {
      message = errorResponse.message;
    }

    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  try {
    return response.json();
  } catch {
    throw new Error(
      "Nepavyko perskaityti serverio atsakymo. Bandykite dar kartą.",
    );
  }
}

export function apiGet(path) {
  return request(path);
}

export function apiPost(path, body) {
  return request(path, {
    method: "POST",
    body,
  });
}

//Backend failo kelias paverčiamas į URL, nebent pateikiamas jau pilnas URL
export function buildUrl(path) {
  if (!path) {
    return;
  }

  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  return `${BASE_URL}${path}`;
}
