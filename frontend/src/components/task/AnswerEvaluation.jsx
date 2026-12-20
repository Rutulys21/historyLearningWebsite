const EVALUATION_STATUS = {
  PENDING: "PENDING",
  EVALUATED: "EVALUATED",
  FAILED: "FAILED",
};

export default function AnswerEvaluation({
  task,
  result,
  examResult,
  correctOption,
}) {
  const isFailed =
    result?.evaluationStatus === EVALUATION_STATUS.FAILED ||
    examResult?.failedEvaluationTaskIds?.includes(task.id);

  const isPending =
    result?.evaluationStatus === EVALUATION_STATUS.PENDING ||
    examResult?.pendingTaskIds?.includes(task.id);

  if (isFailed) {
    return (
      <div
        role="status"
        className="border border-gray-200 bg-gray-50 p-4 text-gray-900"
      >
        <p className="font-semibold">AI vertinimas nepavyko.</p>
        <p className="mt-1 text-sm">
          Atsakymas išsaugotas, tačiau jam nebuvo priskirta 0 balų. Kartojimo
          režime vertinimą galite bandyti dar kartą.
        </p>
      </div>
    );
  }

  if (isPending) {
    return (
      <div
        role="status"
        className="border border-gray-200 bg-gray-50 p-4 text-gray-800"
      >
        Atsakymas išsaugotas ir laukia vertinimo.
      </div>
    );
  }

  if (!result) {
    if (examResult?.unansweredTaskIds?.includes(task.id)) {
      return <p>Ši užduotis palikta neatsakyta.</p>;
    }
    return null;
  }

  let evaluationText = "Atsakymas įvertintas iš dalies teisingai";
  let evaluationClass = "font-semibold text-orange-700";

  if (result.score === result.maxScore) {
    evaluationText = "Atsakymas įvertintas teisingai.";
    evaluationClass = "font-semibold text-green-700";
  } else if (result.score === 0) {
    evaluationText = "Atsakymas įvertintas 0 balų.";
    evaluationClass = "font-semibold text-red-700";
  }

  return (
    <div className="text-gray-800">
      <p className={evaluationClass}>{evaluationText}</p>

      <p className="mt-1 text-gray-700">
        Balai: {result.score}/{result.maxScore}
      </p>

      {task.type === "OPEN" && result.aiFeedback && (
        <div className="mt-4 border border-gray-200 bg-gray-50 p-4">
          <p className="font-semibold text-gray-900">DI komentaras</p>

          <p className="mt-2 whitespace-pre-line leading-relaxed text-gray-800">
            {result.aiFeedback}
          </p>
        </div>
      )}

      {task.type === "TEST" && correctOption && (
        <p className="mt-3 text-gray-700">
          <span className="font-medium">Teisingas atsakymas:</span>{" "}
          {correctOption.text}
        </p>
      )}

      {result.correctAnswerText && (
        <p className="mt-3 whitespace-pre-line text-gray-700">
          <span className="font-medium">Pavyzdinis atsakymas:</span>{" "}
          {result.correctAnswerText}
        </p>
      )}

      {result.explanation && (
        <p className="mt-2 whitespace-pre-line text-gray-700">
          <span className="font-medium">Paaiškinimas:</span>{" "}
          {result.explanation}
        </p>
      )}
    </div>
  );
}
