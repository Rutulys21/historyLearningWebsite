const BUTTON_CLASS =
  "border px-4 py-2 font-medium transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "focus-visible:outline-red-800 ";

function viewButtonClass(isActive) {
  return `${BUTTON_CLASS} ${
    isActive
      ? "border-red-800 bg-gray-100 text-gray-900 outline-1"
      : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
  }`;
}

export default function ExamViewNavigation({
  isResultsView,
  onShowTasks,
  onShowResults,
  onGoHome,
}) {
  return (
    <nav
      aria-label="Baigto egzamino peržiūra"
      className="flex flex-col mt-6 gap-2 border-gray-200 bg-white p-3 sm:flex-row"
    >
      <button
        type="button"
        aria-pressed={!isResultsView}
        onClick={onShowTasks}
        className={viewButtonClass(!isResultsView)}
      >
        Užduočių peržiūra
      </button>

      <button
        type="button"
        aria-pressed={isResultsView}
        onClick={onShowResults}
        className={viewButtonClass(isResultsView)}
      >
        Rezultatų suvestinė
      </button>

      <button
        type="button"
        onClick={onGoHome}
        className={`${BUTTON_CLASS} border-gray-300 bg-white text-gray-700 hover:bg-gray-50 sm:ml-auto`}
      >
        Grįžti į pradžią
      </button>
    </nav>
  );
}
