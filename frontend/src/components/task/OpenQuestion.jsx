export default function OpenQuestion({
  answer = "",
  onAnswerChange,
  fields = [],
  fieldValues = {},
  onFieldChange,
}) {
  if (fields.length > 0) {
    return (
      <fieldset className="space-y-4">
        <p className="text-sm text-gray-700">
          Kiekviename lauke pateikite tiek atsakymų, kiek prašoma. Pateikus
          kelis savarankiškus atsakymus laukas bus neįskaitomas. Vieną
          atsakymągalite paaiškinti keliais sakiniais.
        </p>
        <legend className="mb-2 font-medium text-gray-800">
          Jūsų atsakymas
        </legend>

        {fields.map((field) => {
          const inputId = `open-answer-${field.fieldKey}`;

          return (
            <div key={field.fieldKey}>
              <label htmlFor={inputId} className="mb-2 block font-medium">
                {field.label}
              </label>

              <textarea
                id={inputId}
                value={fieldValues[field.fieldKey] ?? ""}
                onChange={(event) =>
                  onFieldChange(field.fieldKey, event.target.value)
                }
                rows={2}
                className="w-full resize-y border border-gray-300 p-3 focus-visible:outline-red-800"
              />
            </div>
          );
        })}
      </fieldset>
    );
  }

  return (
    <div>
      <label
        className="mb-2 block font-medium text-gray-800"
        htmlFor="open-answer"
      >
        Jūsų atsakymas
      </label>

      <textarea
        id="open-answer"
        value={answer}
        onChange={(event) => onAnswerChange(event.target.value)}
        rows={7}
        placeholder="Įveskite atsakymą čia..."
        className="w-full resize-y rounded-lg border border-gray-300 p-3 text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
      />

      <p className="mt-1 text-right text-sm text-gray-500">
        {answer.length} simbolių
      </p>
    </div>
  );
}
