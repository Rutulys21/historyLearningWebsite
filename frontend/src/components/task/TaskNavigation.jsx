const BUTTON_CLASS =
  "cursor-pointer border px-4 py-2 font-medium transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "focus-visible:outline-red-800 " +
  "disabled:cursor-not-allowed disabled:opacity-50 " +
  "border-gray-300 bg-white text-gray-800 hover:bg-gray-50";

export default function TaskNavigation({
  canGoPrevious,
  canGoNext,
  onPrevious,
  onNext,
  nextLabel = "Toliau",
  showNext = true,
}) {
  return (
    <nav
      aria-label="Užduočių navigacija"
      className="mt-6 flex items-center justify-between gap-3"
    >
      <button
        type="button"
        onClick={onPrevious}
        disabled={!canGoPrevious}
        className={`${BUTTON_CLASS}`}
      >
        Atgal
      </button>

      {showNext && (
        <button
          type="button"
          onClick={onNext}
          disabled={!canGoNext}
          className={`${BUTTON_CLASS}`}
        >
          {nextLabel}
        </button>
      )}
    </nav>
  );
}
