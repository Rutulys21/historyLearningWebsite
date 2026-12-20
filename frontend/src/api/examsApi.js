import { apiPost } from "./apiClient.js";
/*
Egzaminų API užklausos

Čia submitExam pateikia visus vieno egzamino mokinio atsakymus vertinimui. Po to backend grąžina rezultatą ir užd įvertinimus.
*/
export function submitExam(examId, request) {
  return apiPost(`/exams/${examId}/submissions`, request);
}
