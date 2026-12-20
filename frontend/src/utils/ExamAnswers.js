//Egzamino atsakymų ir rezultatų transofmravimo funkcijos

/* 
Suformuoja backend SubmitExamRequest.answers masyvą

Į masyvą įtraukiamos tik atsakytos užduotys. TEST užduočiai
perduodamas optionId, o OPEN užduočiai – apkarpytas answerText
*/
export function buildExamAnswers(tasks, answersByTaskId) {
  const answers = [];

  for (const task of tasks) {
    const answer = answersByTaskId[task.id];

    if (task.type === "TEST" && answer?.optionId != null) {
      answers.push({
        taskId: task.id,
        optionId: answer.optionId,
        answerText: null,
      });
    }

    if (task.type === "OPEN" && answer?.answerText?.trim()) {
      answers.push({
        taskId: task.id,
        optionId: null,
        answerText: answer.answerText.trim(),
      });
    }
  }

  return answers;
}

// Sugrupuoja SubmitAnswerResponse rezultatus pagal taskId.
// konkrečios užduoties rezultatą galime gauti tiesiogiai naudojant resultsByTaskId[taskId]
export function mapEvaluatedAnswersByTaskId(evaluatedAnswers) {
  const resultsByTaskId = {};

  for (const answer of evaluatedAnswers) {
    resultsByTaskId[answer.taskId] = answer;
  }

  return resultsByTaskId;
}
