const STATUS_STYLES = {
  gray: {
    box: "border-gray-300 bg-white hover:bg-gray-50",
    text: "text-gray-700",
    ring: "ring-1 ring-gray-600",
  },
  lgreen: {
    box: "border-green-200 bg-green-50 hover:bg-green-100",
    text: "text-green-800",
    ring: "ring-1 ring-green-600",
  },
  green: {
    box: "border-green-400 bg-green-100 hover:bg-green-200",
    text: "text-green-950",
    ring: "ring-1 ring-green-700",
  },
  red: {
    box: "border-red-300 bg-red-50 hover:bg-red-100",
    text: "text-red-800",
    ring: "ring-1 ring-red-700",
  },
  orange: {
    box: "border-orange-300 bg-orange-50 hover:bg-orange-100",
    text: "text-orange-900",
    ring: "ring-1 ring-orange-700",
  },
};

function hasAnswer(answer) {
  if (!answer) {
    return false;
  }

  if (answer.optionId != null) {
    return true;
  }

  return Boolean(answer.answerText?.trim());
}

export default function TaskSidebar({
  tasks,
  currentIndex,
  answersByTaskId,
  resultsByTaskId,
  lastCheckedResultByTaskId,
  examResult,
  onSelect,
  isLoading,
  isPracticeMode = false,
}) {
  return (
    <aside className="self-start rounded-none border border-gray-200 bg-white p-4 shadow-sm lg:sticky lg:top-4">
      <h2 className="mb-3 font-semibold text-gray-900">Užduotys</h2>

      <div className="grid grid-cols-5 gap-2 sm:grid-cols-8 lg:grid-cols-4">
        {tasks.map((task, index) => {
          const isCurrent = index === currentIndex;
          const isAnswered = hasAnswer(answersByTaskId[task.id]);
          const taskResult = resultsByTaskId[task.id];
          const lastCheckedResult = lastCheckedResultByTaskId[task.id];
          const displayNumber = isPracticeMode ? index + 1 : task.taskNumber;
          let statusText = isAnswered ? "Atsakyta" : "Neatsakyta";
          let tone = isAnswered ? "lgreen" : "gray";

          if (isPracticeMode && lastCheckedResult) {
            if (lastCheckedResult.evaluationStatus === "FAILED") {
              statusText = "Vertinimas nepavyko";
              tone = "gray";
            } else if (lastCheckedResult.evaluationStatus === "PENDING") {
              statusText = "Laukia vertinimo";
              tone = "gray";
            } else if (lastCheckedResult.score === lastCheckedResult.maxScore) {
              statusText = "Teisingai";
              tone = "green";
            } else if (lastCheckedResult.score === 0) {
              statusText = "Neteisingai";
              tone = "red";
            } else {
              statusText = "Iš dalies teisingai";
              tone = "orange";
            }
          }

          if (examResult) {
            statusText = "Neįvertinta";
            tone = "gray";

            if (examResult.unansweredTaskIds.includes(task.id)) {
              statusText = "Praleista";
              tone = "red";
            } else if (examResult.failedEvaluationTaskIds.includes(task.id)) {
              statusText = "Vertinimas nepavyko";
            } else if (examResult.pendingTaskIds.includes(task.id)) {
              statusText = "Laukia vertinimo";
            } else if (taskResult?.score != null) {
              if (taskResult.score === taskResult.maxScore) {
                statusText = "Teisingai";
                tone = "green";
              } else if (taskResult.score === 0) {
                statusText = "Neteisingai";
                tone = "red";
              } else {
                statusText = "Iš dalies teisingai";
                tone = "orange";
              }
            }
          }

          const hasStatusStyle =
            isAnswered || lastCheckedResult != null || examResult !== null;

          const style = STATUS_STYLES[tone];

          return (
            <button
              key={task.id}
              type="button"
              onClick={() => onSelect(index)}
              disabled={isLoading}
              aria-current={isCurrent ? "step" : undefined}
              aria-label={`Atidaryti ${displayNumber} užduotį: ${statusText}`}
              title={statusText}
              className={`rounded-full border px-2 py-2 text-sm font-medium transition-colors ${style.text}   
              ${
                isCurrent && !hasStatusStyle
                  ? "border-red-800 bg-gray-100 ring-1 ring-red-800"
                  : style.box
              }
              ${isCurrent && hasStatusStyle ? style.ring : ""}
              ${isLoading ? "cursor-wait opacity-70" : "cursor-pointer"}
              focus-visible:outline-2 focus-visible:outline-offset-2
              focus-visible:outline-gray-900`}
            >
              {displayNumber}
            </button>
          );
        })}
      </div>

      <div className="mt-4 space-y-1 text-xs">
        {examResult ? (
          <>
            <p className="text-green-800">Žalia – teisingai</p>
            <p className="text-red-800">Raudona – neteisingai arba praleista</p>
            <p className="text-orange-900">Oranžinė – iš dalies teisingai</p>
            <p className="text-gray-700">Pilka – neįvertinta</p>
          </>
        ) : isPracticeMode ? (
          <>
            <p className="text-green-700">
              Šviesiai žalia – atsakyta, dar nepatikrinta
            </p>
            <p className="text-green-900">Žalia – teisingai</p>
            <p className="text-red-800">Raudona – neteisingai</p>
            <p className="text-orange-900">Oranžinė – iš dalies teisingai</p>
          </>
        ) : (
          <p className="text-green-700">Šviesiai žalia – atsakyta</p>
        )}
      </div>
    </aside>
  );
}
