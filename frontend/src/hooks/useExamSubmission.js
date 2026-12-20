import { useState } from "react";

import { submitExam } from "../api/examsApi";
import {
  buildExamAnswers,
  mapEvaluatedAnswersByTaskId,
} from "../utils/ExamAnswers.js";

// Egzamino pateikimo valdymas
// Hook gauna egzamino užduotis, atsakymus ir metodą pakeisti rezultatus su įvertintais. Pateikus egzaminą bendras rezultatas saugomas šiame hook
export function useExamSubmission({ tasks, answersByTaskId, replaceResults }) {
  const [activeExamId, setActiveExamId] = useState(null);
  const [examResult, setExamResult] = useState(null);
  const [isExamSubmitting, setIsExamSubmitting] = useState(false);
  const [examError, setExamError] = useState(null);

  const isExamFinished = examResult !== null;

  //Egzaminas laikomas baigtu, kai backend grąžina SubmitExamResponse.
  function resetExam() {
    setActiveExamId(null);
    setExamResult(null);
    setExamError(null);
    setIsExamSubmitting(false);
  }

  function startExam(examId) {
    setActiveExamId(Number(examId));
  }

  /*
  Suformuoja visus atsakymus ir pateikia juos į backend

  Backend atsakymus įvertina ir rezultatai paverčiami iš masyvo į objektą, kuriame rezultatai pateikiami pagal taskId ir perduodamas useTaskSession per replaceResults
  */
  async function finishExam() {
    if (
      isExamFinished ||
      activeExamId === null ||
      tasks.length === 0 ||
      isExamSubmitting
    ) {
      return;
    }

    const answers = buildExamAnswers(tasks, answersByTaskId);
    const unansweredCount = tasks.length - answers.length;

    /*
    Perspėjimas dėl neatsakytų užduočių, nes jos nesiunčiamos answers masyve
    */
    const message =
      unansweredCount > 0
        ? `Neatsakyta užduočių: ${unansweredCount}. Ar tikrai norite baigti egzaminą?`
        : "Ar tikrai norite baigti egzaminą?";

    if (!window.confirm(message)) {
      return;
    }

    try {
      setIsExamSubmitting(true);
      setExamError(null);

      const result = await submitExam(activeExamId, { answers });

      const evaluatedResults = mapEvaluatedAnswersByTaskId(
        result.evaluatedAnswers,
      );

      replaceResults(evaluatedResults);
      setExamResult(result);
    } catch (error) {
      setExamError(error.message);
    } finally {
      setIsExamSubmitting(false);
    }
  }

  return {
    examResult,
    examError,
    isExamSubmitting,
    isExamFinished,
    resetExam,
    startExam,
    finishExam,
  };
}
