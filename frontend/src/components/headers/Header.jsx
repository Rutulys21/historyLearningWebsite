export default function Header({ onClick, disabled = false }) {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
        <h1>
          <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            className="text-left text-xl font-semibold text-red-800
              transition-colors hover:text-red-950
              focus-visible:outline-2 focus-visible:outline-offset-4
              focus-visible:outline-red-800
              disabled:cursor-not-allowed disabled:opacity-50
              cursor-pointer
            "
          >
            Istorijos egzaminai
          </button>
        </h1>
      </div>
    </header>
  );
}
