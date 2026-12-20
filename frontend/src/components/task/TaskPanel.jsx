import AnswerEvaluation from "./AnswerEvaluation";
export default function TaskActionPanel({
  showSubmitControls,
  onSubmit,
  isSubmitDisabled,
  submitLabel,
  answerError,

  showHintControls,
  onHintRequest,
  hint,
  hintError,
  isHintLoading,
  isHintRequestDisabled,

  task,
  result,
  examResult,
  correctOption,
}) {
  const hintButtonLabel = isHintLoading
    ? "Generuojama"
    : hint
      ? "Užuomina pateikta"
      : "Gauti DI užuominą";

  const showAction = showSubmitControls || showHintControls;

  const hasEvaluation =
    result !== null ||
    examResult?.unansweredTaskIds?.includes(task.id) ||
    examResult?.failedEvaluationTaskIds?.includes(task.id) ||
    examResult?.pendingTaskIds?.includes(task.id);

  const showFeedback = hasEvaluation || hint;
  return (
    <section className="mt-4 border border-gray-200 bg-white">
      {showAction && (
        <div className="p-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            {showSubmitControls && (
              <button
                type="button"
                onClick={onSubmit}
                disabled={isSubmitDisabled}
                className="flex-1 border border-red-800 bg-red-800 px-4 py-2
                  font-medium text-white transition-colors
                  hover:border-red-900 hover:bg-red-900
                  disabled:cursor-not-allowed disabled:border-gray-300
                  disabled:bg-gray-300"
              >
                {submitLabel}
              </button>
            )}
            {showHintControls && (
              <button
                type="button"
                onClick={onHintRequest}
                disabled={isHintRequestDisabled}
                className="flex-1 border border-gray-300 bg-white px-4 py-2
                  font-medium text-gray-800 transition-colors
                  hover:bg-gray-100
                  disabled:cursor-not-allowed disabled:text-gray-400"
              >
                {hintButtonLabel}
              </button>
            )}
          </div>

          {answerError && (
            <p role="alert" className="mt-3 text-red-700">
              {answerError}
            </p>
          )}

          {hintError && (
            <p role="alert" className="mt-3 text-red-700">
              {hintError}
            </p>
          )}
        </div>
      )}

      {showFeedback && (
        <div
          className={`space-y-4 p-4 ${showAction ? "border-t border-gray-200" : ""}`}
        >
          {hasEvaluation && (
            <AnswerEvaluation
              task={task}
              result={result}
              examResult={examResult}
              correctOption={correctOption}
            />
          )}

          {hint && (
            <div
              role="status"
              className="border border-gray-200 bg-gray-50 p-4"
            >
              <p className="font-semibold text-gray-900">DI užuomina</p>

              <p className="mt-2 whitespace-pre-line leading-relaxed text-gray-800">
                {hint}
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
