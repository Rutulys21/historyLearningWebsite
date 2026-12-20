const TASK_TYPE = {
  TEST: "Testinė užduotis",
  OPEN: "Atvirojo tipo užduotis",
};

const MODES = [
  { value: "EXAM", label: "Egzaminai" },
  { value: "PRACTICE", label: "Kartojimas" },
];

const CONTROL_CLASS =
  "w-full min-w-0 border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 transition-colors hover:bg-gray-50 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-800 disabled:cursor-not-allowed disabled:opacity-50";
export default function TaskFilter({
  options,
  filters,
  mode,
  onModeChange,
  onChange,
  //onSubmit,
  onReset,
  isLoading = false,
  isCollapsed,
  onToggle,
  search,
  onSearchChange,
}) {
  const isExamMode = mode === "EXAM";

  const exams = options?.exams ?? [];
  const periods = options?.periods ?? [];
  const types = options?.types ?? [];

  function handleChange(event) {
    const { name, value } = event.target;

    onChange({ ...filters, [name]: value });
  }

  const toggleButton = (
    <button
      type="button"
      onClick={onToggle}
      disabled={isLoading}
      className="shrink-0 self-end border border-gray-300
      px-3 py-2 text-sm font-medium text-gray-600
      transition-colors hover:bg-gray-50
      focus-visible:outline-2 focus-visible:outline-offset-2
      focus-visible:outline-red-800
      disabled:cursor-not-allowed disabled:opacity-50"
    >
      {isCollapsed ? "Rodyti pasirinkimus" : "Slėpti pasirinkimus"}
    </button>
  );

  return (
    <section className="border border-gray-200 bg-white p-4 sm:p-5">
      {isCollapsed && <div className="flex justify-end">{toggleButton}</div>}

      {!isCollapsed && (
        <fieldset
          id="task-filter-controls"
          disabled={isLoading}
          className="min-w-0"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-end">
            <div
              role="group"
              aria-label="Sprendimo režimas"
              className="flex shrink-0"
            >
              {MODES.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => onModeChange(item.value)}
                  className={`flex-1 border px-4 py-2 text-sm
                    font-medium transition-colors
                    focus-visible:outline-1
                  focus-visible:outline-red-800
                    disabled:cursor-not-allowed disabled:opacity-50
                    ${
                      mode === item.value
                        ? "border-red-800 bg-gray-100 text-gray-900"
                        : "border-gray-300 text-gray-600 hover:bg-gray-50"
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="min-w-0 flex-1">
              <input
                type="search"
                value={search}
                onChange={(event) => onSearchChange(event.target.value)} // įvestas tekstas į laukelį
                placeholder="Ieškoti pagal metus arba pavadinimą..."
                className={CONTROL_CLASS}
              />
            </div>

            {toggleButton}
          </div>

          {!isExamMode && (
            <>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label
                    htmlFor="examId"
                    className="mb-1 block text-sm text-gray-700"
                  >
                    Egzaminas
                  </label>

                  <select
                    id="examId"
                    name="examId"
                    value={filters.examId}
                    onChange={handleChange}
                    className={CONTROL_CLASS}
                  >
                    <option value="">Visi egzaminai</option>

                    {exams.map((exam) => (
                      <option key={exam.id} value={exam.id}>
                        {exam.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="period"
                    className="mb-1 block text-sm text-gray-700"
                  >
                    Laikotarpis
                  </label>

                  <select
                    id="period"
                    name="period"
                    value={filters.period}
                    onChange={handleChange}
                    className={CONTROL_CLASS}
                  >
                    <option value="">Visi laikotarpiai</option>

                    {periods.map((period) => (
                      <option key={period} value={period}>
                        {period}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="type"
                    className="mb-1 block text-sm text-gray-700"
                  >
                    Užduoties tipas
                  </label>

                  <select
                    id="type"
                    name="type"
                    value={filters.type}
                    onChange={handleChange}
                    className={CONTROL_CLASS}
                  >
                    <option value="">Visi užduočių tipai</option>

                    {types.map((type) => (
                      <option key={type} value={type}>
                        {TASK_TYPE[type] ?? type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={onReset}
                  className="border border-gray-300 px-4 py-2
                    text-sm text-gray-700 hover:bg-gray-50
                    focus-visible:outline-1
                  focus-visible:outline-red-800
                    disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Išvalyti filtrus
                </button>

                {/* <button
                  type="submit"
                  className="border border-red-800 px-4 py-2
                    text-sm font-medium text-gray-800 hover:bg-gray-100
                    focus-visible:outline-1
                  focus-visible:outline-red-800
                    disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Pradėti kartojimą
                </button> */}
              </div>
            </>
          )}
        </fieldset>
      )}
    </section>
  );
}
