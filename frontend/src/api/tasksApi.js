import { apiGet, apiPost } from "./apiClient.js";
// Užduočių API funkcijos

// Užkrauna vienos užduoties duomenis
export function fetchTaskById(id) {
  return apiGet(`/tasks/${id}`);
}

// Užkrauna galimus filtrus, kurie naudojami paieškoje
export function fetchFilterOptions() {
  return apiGet("/tasks/filters");
}

//Iš parinktų filtrų suformuoja URL query parametrus ir užkrauna atitinkančių užd sąrašą
export function fetchTasks({ examId, period, type } = {}) {
  const params = new URLSearchParams();

  if (examId) params.append("examId", examId);
  if (period) params.append("period", period);
  if (type) params.append("type", type);

  const query = params.toString();
  const path = `/tasks${query ? `?${query}` : ""}`;

  return apiGet(path);
}

// Pateikia vienos praktikos užduoties atsakymą ir grąžina įvertinimą
export function submitAnswer(id, request) {
  return apiPost(`/tasks/${id}/attempts`, request);
}

// Paprašo AI užuominos, gali būti be konteksto arba su (jeigu yra atsakymas parinktas ar pradėtas rašyti tekstas)
export function requestHint(id, request = {}) {
  return apiPost(`/tasks/${id}/hint`, request);
}
