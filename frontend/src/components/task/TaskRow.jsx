export default function TaskRow({
  title,
  description,
  actionLabel,
  onStart,
  disabled = false,
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onStart}
        disabled={disabled}
        className="flex w-full flex-col items-start gap-3 border-b border-gray-200 bg-white px-4 py-5 text-left transition-colors hover:bg-gray-50
          focus-visible:outline-2 focus-visible:outline-offset-2
          focus-visible:outline-gray-300
          disabled:cursor-not-allowed disabled:opacity-50
          sm:flex-row sm:items-center sm:justify-between"
      >
        <span className="min-w-0 flex-1">
          <span className="block wrap-break-word font-medium text-red-800">
            {title}
          </span>

          {description && (
            <span className="mt-1 block text-sm text-gray-600">
              {description}
            </span>
          )}
        </span>

        <span className="shrink-0 text-sm font-medium text-gray-700">
          {actionLabel}
        </span>
      </button>
    </li>
  );
}
