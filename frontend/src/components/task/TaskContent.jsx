import OpenQuestion from "./OpenQuestion";
import TestQuestion from "./TestQuestion";
import TaskSources from "./TaskSources";

export default function TaskContent({ task, answer, onAnswerChange }) {
  if (!task) {
    return null;
  }

  const taskNumber = String(task.taskNumber).replace(/^0+(?=\d)/, "");

  const numberPrefix = `${taskNumber}.`;

  const questionText = task.text.startsWith(numberPrefix)
    ? task.text.slice(numberPrefix.length).trim()
    : task.text;
  let answerContent;

  if (task.type === "TEST") {
    answerContent = (
      <TestQuestion
        options={task.options}
        selectedOptionId={answer?.optionId ?? null}
        onOptionChange={(optionId) => onAnswerChange({ optionId })}
      />
    );
  } else if (task.type === "OPEN") {
    const fields = task.answerFields ?? [];
    const fieldValues = answer?.fieldValues ?? {};

    // Atnaujina pakeistą lauką, išlaikydama kitų laukų įvestis
    function handleFieldChange(fieldKey, value) {
      const nextValues = {};
      let hasAnswer = false;

      for (const field of fields) {
        const text =
          field.fieldKey === fieldKey
            ? value
            : (fieldValues[field.fieldKey] ?? "");

        nextValues[field.fieldKey] = text;

        if (text.trim()) {
          hasAnswer = true;
        }
      }

      //  Visiškai tuščias atsakymas paliekamas tuščias. Keli užpildomi laukai perduodami JSON objektu,o vienas tekstu.
      let answerText = "";

      if (hasAnswer) {
        if (fields.length > 1) {
          answerText = JSON.stringify(nextValues);
        } else {
          answerText = nextValues[fields[0].fieldKey];
        }
      }

      onAnswerChange({
        fieldValues: nextValues,
        answerText,
      });
    }

    answerContent = (
      <OpenQuestion
        answer={answer?.answerText ?? ""}
        onAnswerChange={(answerText) => onAnswerChange({ answerText })}
        fields={fields}
        fieldValues={fieldValues}
        onFieldChange={handleFieldChange}
      />
    );
  } else {
    answerContent = (
      <p className="text-red-600">Nežinomas užduoties tipas: {task.type}</p>
    );
  }

  return (
    <div className="border border-gray-200 bg-white p-4 sm:p-6">
      <TaskSources sources={task.sources} images={task.images} />

      <h2 className="mb-2 text-xl font-semibold leading-snug text-gray-900">
        {questionText}
      </h2>

      <p className="mb-2 text-sm text-gray-600">
        Maksimalus taškų skaičius: {task.maxScore}
      </p>

      {task.contextText?.trim() && (
        <p className="mb-4 text-gray-800">{task.contextText}</p>
      )}

      {answerContent}
    </div>
  );
}
