export default function ExamResults({ result, tasks, resultsByTaskId }) {
  const pendingCount = result.pendingTaskIds.length;
  const failedCount = result.failedEvaluationTaskIds.length;
  const hasIncompleteEvaluations = pendingCount > 0 || failedCount > 0;

  return (
    <section className="mt-6 border border-gray-200 bg-white p-6">
      <h2 className="text-xl font-bold text-gray-900">Egzamino rezultatai</h2>

      <div className="mt-4 space-y-2 text-gray-900">
        {hasIncompleteEvaluations ? (
          <p>
            Kol kas surinkta balų: <strong>{result.earnedScore}</strong>.
            Rezultatas dar negalutinis
          </p>
        ) : (
          <p>
            Rezultatas:{" "}
            <strong>
              {result.earnedScore}/{result.totalMaxScore}
            </strong>
          </p>
        )}

        <p>
          Atsakyta užduočių: {result.answeredTaskCount}/{result.totalTaskCount}
        </p>

        <p>Įvertinta: {result.evaluatedAnswers.length}</p>

        <p>Neatsakyta: {result.unansweredTaskIds.length}</p>

        <p>Laukia vertinimo: {pendingCount}</p>

        <p>Nepavyko įvertinti: {failedCount}</p>

        <p>Viso egzamino maksimali balų suma: {result.totalMaxScore}</p>

        <p className="text-sm text-gray-600">
          Įvertintuose atsakymuose surinkta {result.earnedScore} iš{" "}
          {result.gradedMaxScore} galimų balų.
        </p>
      </div>

      {pendingCount > 0 && (
        <p role="status" className="mt-4 p-4 text-sm text-gray-900">
          Kai kurie atsakymai išsaugoti ir dar laukia vertinimo. Jie nelaikomi
          neteisingais atsakymais.
        </p>
      )}

      {failedCount > 0 && (
        <p role="status" className="mt-4 bg-rose-50 p-4 text-sm text-rose-900">
          Kai kurių atviro tipo atsakymų AI vertinimas nepavyko. Atsakymai
          išsaugoti, tačiau jiems nebuvo priskirta 0 balų ir jie neįtraukti į
          galutinį rezultatą.
        </p>
      )}

      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">
            Atskirų egzamino užduočių rezultatai
          </caption>

          <thead>
            <tr className="border-b border-gray-200">
              <th scope="col" className="p-3">
                Užduotis
              </th>

              <th scope="col" className="p-3">
                Būsena
              </th>

              <th scope="col" className="p-3">
                Balai
              </th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task) => {
              const taskResult = resultsByTaskId[task.id];

              let status = "Neįvertinta";
              let statusClass = "text-gray-700";
              let score = "-";

              if (result.unansweredTaskIds.includes(task.id)) {
                status = "Praleista";
                statusClass = "text-red-800";
                score = `0 / ${task.maxScore}`;
              } else if (result.failedEvaluationTaskIds.includes(task.id)) {
                status = "Vertinimas nepavyko";
                statusClass = "text-gray-700";
              } else if (result.pendingTaskIds.includes(task.id)) {
                status = "Laukia vertinimo";
                statusClass = "text-gray-700";
              } else if (taskResult) {
                score = `${taskResult.score} / ${taskResult.maxScore}`;

                if (taskResult.score === taskResult.maxScore) {
                  status = "Teisingai";
                  statusClass = "text-green-800";
                } else if (taskResult.score === 0) {
                  status = "Neteisingai";
                  statusClass = "text-red-800";
                } else {
                  status = "Iš dalies teisingai";
                  statusClass = "text-orange-800";
                }
              }

              return (
                <tr key={task.id} className="border-b border-gray-100">
                  <th scope="row" className="p-3 font-medium">
                    {task.taskNumber}
                  </th>

                  <td className={`p-3 font-medium ${statusClass}`}>{status}</td>

                  <td className="p-3">{score}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-sm text-gray-600">
        Užduotis galite peržiūrėti naudodami navigaciją. Norėdami spręsti iš
        naujo, pradėkite naują sesiją.
      </p>
    </section>
  );
}
