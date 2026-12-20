import { useState } from "react";

import { requestHint } from "../api/tasksApi";

/*
Užuominos ir jų klaidos saugomos pagal taskId. Hook gauna currentTaskId
ir pagal jį grąžina šiuo metu rodomai užduočiai priklausančią užuominą, klaidą bei būseną
*/

export function useTaskHints(currentTaskId) {
  const [hintsByTaskId, setHintsByTaskId] = useState({});
  const [hintErrorsByTaskId, setHintErrorsByTaskId] = useState({});
  const [hintLoadingTaskId, setHintLoadingTaskId] = useState(null);

  const isHintLoading = hintLoadingTaskId !== null;

  const currentHint =
    currentTaskId != null ? (hintsByTaskId[currentTaskId] ?? null) : null;

  const currentHintError =
    currentTaskId != null ? (hintErrorsByTaskId[currentTaskId] ?? null) : null;

  const isCurrentHintLoading = hintLoadingTaskId === currentTaskId;

  // Išvalomi visi hints pradedant naują sesiją
  function resetHints() {
    setHintsByTaskId({});
    setHintErrorsByTaskId({});
    setHintLoadingTaskId(null);
  }

  // Pakeitus atsakymą sena užuomina bus nebeaktuali, todėl reikia pašalinti tik tos užd užuomina, kitų užd užuominos neliečiamos
  function clearHint(taskId) {
    setHintsByTaskId((prev) => ({
      ...prev,
      [taskId]: null,
    }));

    setHintErrorsByTaskId((prev) => ({
      ...prev,
      [taskId]: null,
    }));
  }
  // Paprašo AI užuominos pasirinktai užduočiai, perduodamas su taskId mokinio atsakymas, kur gautas HintResponse išsaugomas
  async function requestTaskHint(taskId, answer) {
    try {
      setHintLoadingTaskId(taskId);

      setHintErrorsByTaskId((prev) => ({
        ...prev,
        [taskId]: null,
      }));

      const result = await requestHint(taskId, {
        optionId: answer?.optionId ?? null,
        answerText: answer?.answerText ?? null,
      });

      setHintsByTaskId((prev) => ({
        ...prev,
        [taskId]: result.hint,
      }));
    } catch (error) {
      setHintErrorsByTaskId((previousErrors) => ({
        ...previousErrors,
        [taskId]: error.message,
      }));
    } finally {
      setHintLoadingTaskId(null);
    }
  }

  return {
    currentHint,
    currentHintError,
    isHintLoading,
    isCurrentHintLoading,
    resetHints,
    clearHint,
    requestTaskHint,
  };
}
