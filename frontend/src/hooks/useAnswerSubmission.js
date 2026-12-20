import { useState } from "react";

import { submitAnswer } from "../api/tasksApi";

/*
Valdo vienos praktikos užduoties atsakymo pateikimą
Hook gauna dabartinę užduotį ir jos atsakymą, patikrina duomenis, siunčia į backend
ir perduoda submitAnswerResponse į useTaskSession hook
*/
export function useAnswerSubmission({
  currentTask,
  currentAnswer,
  saveResult,
}) {
  const [isAnswerSubmitting, setIsAnswerSubmitting] = useState(false);
  const [answerError, setAnswerError] = useState(null);

  //Patikrina atsakymą pagal užduoties tipą ir pateikia jį veritimui
  async function submitCurrentAnswer() {
    if (!currentTask) {
      return;
    }

    const taskId = currentTask.id;
    const answerText = currentAnswer?.answerText?.trim() || null;

    if (currentTask.type === "TEST" && currentAnswer?.optionId == null) {
      setAnswerError("Pasirinkite variantą");
      return;
    }

    if (currentTask.type === "OPEN" && !answerText) {
      setAnswerError("Įrašykite atsakymą");
      return;
    }

    try {
      setIsAnswerSubmitting(true);
      setAnswerError(null);

      const result = await submitAnswer(taskId, {
        optionId: currentTask.type === "TEST" ? currentAnswer.optionId : null,
        answerText: currentTask.type === "OPEN" ? answerText : null,
      });

      saveResult(taskId, result);
    } catch (error) {
      setAnswerError(error.message);
    } finally {
      setIsAnswerSubmitting(false);
    }
  }

  function clearAnswerError() {
    setAnswerError(null);
  }

  return {
    isAnswerSubmitting,
    answerError,
    submitCurrentAnswer,
    clearAnswerError,
  };
}
