export default function TestQuestion({
  options,
  selectedOptionId = null,
  onOptionChange,
}) {
  if (!options || options.length == 0) {
    return <p className="text-gray-600">Testinė užduotis be pasirinkimų?</p>;
  }

  return (
    <fieldset>
      <legend className="mb-3 font-medium text-gray-900">
        Pasirinkite vieną atsakymą
      </legend>

      <div className="flex flex-col gap-3">
        {options.map((option) => {
          const id = `option-${option.id}`;
          const isSelected = selectedOptionId === option.id;

          return (
            <label
              key={option.id}
              htmlFor={id}
              className={`flex cursor-pointer items-center gap-3  border p-4 transition-colors ${
                isSelected
                  ? "border-gray-800 bg-gray-100"
                  : "border-gray-200 bg-white hover:bg-gray-50"
              }`}
            >
              <input
                id={id}
                type="radio"
                name="task-option"
                value={option.id}
                checked={isSelected}
                onChange={() => onOptionChange(option.id)}
                className="h-4 w-4 shrink-0 accent-gray-800"
              />

              <span className="min-w-0 leading-relaxed text-gray-900">
                {option.text}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
