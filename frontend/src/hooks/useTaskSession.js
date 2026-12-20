import { useState, useEffect } from "react";

import { fetchTaskById, fetchTasks } from "../api/tasksApi";

/*
Valdo pagrindinę praktikos arba egzamino užduočių sesiją.

Hook saugo užduočių sąrašą, dabar pasirinktą užduotį, navigacijos poziciją, visus mokinio atsakymus ir užduočių vertinimo rezultatus
*/
export function useTaskSession({ onError }) {
  const [tasks, setTasks] = useState([]);
  const [currentTask, setCurrentTask] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isCurrentTaskLoading, setIsCurrentTaskLoading] = useState(false);
  const [answersByTaskId, setAnswersByTaskId] = useState({});
  const [resultsByTaskId, setResultsByTaskId] = useState({});
  const [lastCheckedResultByTaskId, setLastCheckedResultByTaskId] = useState(
    {},
  );
  const [isTasksLoading, setIsTasksLoading] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const currentTaskId = tasks[currentIndex]?.id ?? null;

  const isCurrentTaskAvailable =
    !isCurrentTaskLoading && currentTask?.id === currentTaskId;

  const currentAnswer =
    currentTaskId != null ? (answersByTaskId[currentTaskId] ?? null) : null;

  const currentResult =
    currentTaskId != null ? (resultsByTaskId[currentTaskId] ?? null) : null;

  /*
  Po TEST užduoties įvertinimo backend grąžina correctOptionId.
  Pagal jį pilname užduoties options sąraše surandamas visas teisingo
  varianto objektas, įskaitant jo tekstą.
  */
  const correctOption =
    currentResult && isCurrentTaskAvailable
      ? (currentTask.options?.find(
          (option) => option.id === currentResult.correctOptionId,
        ) ?? null)
      : null;

  /*
  Pasikeitus currentTaskId užkrauna pilnus pasirinktos užduoties
  duomenis.

  tasks sąraše yra tik trumpa užduoties informacija, o fetchTaskById
  grąžina TaskDetailsResponse su tekstu, šaltiniais, paveikslėliais
  ir galimais atsakymo variantais.

  ignore apsaugo nuo pasenusios užklausos rezultato įrašymo, jeigu
  vartotojas dar nepasibaigus užklausai pasirenka kitą užduotį.
  */
  useEffect(() => {
    if (currentTaskId == null) {
      return;
    }

    let ignore = false;

    //
    async function loadCurrentTask() {
      try {
        setIsCurrentTaskLoading(true);
        onError(null);

        const data = await fetchTaskById(currentTaskId);

        if (!ignore) {
          setCurrentTask(data);
        }
      } catch (error) {
        if (!ignore) {
          onError(error.message);
        }
      } finally {
        if (!ignore) {
          setIsCurrentTaskLoading(false);
        }
      }
    }

    loadCurrentTask();

    return () => {
      ignore = true;
    };
  }, [currentTaskId, onError]);

  /*
  Pagal pasirinktus filtrus užkrauna naują užduočių sąrašą.

  Prieš užklausą išvaloma ankstesnė sesija. Funkcija grąžina užkrautą
  sąrašą, kad TasksPage galėtų nustatyti aktyvų režimą ir egzamino ID.
  Klaidos atveju grąžinamas null, o tuščias sėkmingas sąrašas yra [].
  */
  async function loadTasks(filters) {
    try {
      setIsTasksLoading(true);
      setHasStarted(true);
      onError(null);

      resetSession();

      const data = await fetchTasks(filters);

      setSessionTasks(data);

      return data;
    } catch (error) {
      onError(error.message);
      return null;
    } finally {
      setIsTasksLoading(false);
    }
  }

  // Išvalo visus sesijų užduočių, atsakymų ir rezultatų duomenis
  function resetSession() {
    setTasks([]);
    setCurrentTask(null);
    setCurrentIndex(0);
    setIsCurrentTaskLoading(false);
    setAnswersByTaskId({});
    setResultsByTaskId({});
    setLastCheckedResultByTaskId({});
  }

  // Išsaugo naują užd sąrašą
  function setSessionTasks(newTasks) {
    setTasks(newTasks);
    setCurrentTask(null);
    setCurrentIndex(0);
  }

  function goPreviousTask() {
    setCurrentIndex((previousIndex) => {
      return Math.max(previousIndex - 1, 0);
    });
  }

  function goNextTask() {
    setCurrentIndex((previousIndex) => {
      return Math.min(previousIndex + 1, tasks.length - 1);
    });
  }

  function selectTask(index) {
    setCurrentIndex(index);
  }

  // Pakeitus atsakymą pašalinamas jo dabartinis įvertinimas, nes ankstesnis rezultatas nebeatitinka naujos įvesties
  function updateAnswer(taskId, answer) {
    setAnswersByTaskId((prev) => ({
      ...prev,
      [taskId]: answer,
    }));

    setResultsByTaskId((prev) => {
      const updatedResults = { ...prev };

      delete updatedResults[taskId];

      return updatedResults;
    });
  }

  // Prideda ar pakeičia praktikos vertinimo rezultatą
  function saveResult(taskId, result) {
    setResultsByTaskId((prev) => ({
      ...prev,
      [taskId]: result,
    }));

    setLastCheckedResultByTaskId((prev) => ({
      ...prev,
      [taskId]: result,
    }));
  }

  // Pakeičia visus rezultatus
  function replaceResults(results) {
    setResultsByTaskId(results);
    setLastCheckedResultByTaskId(results);
  }

  return {
    tasks,
    currentTask,
    currentIndex,
    currentTaskId,
    isCurrentTaskLoading,
    isCurrentTaskAvailable,

    answersByTaskId,
    resultsByTaskId,
    lastCheckedResultByTaskId,
    currentAnswer,
    currentResult,
    correctOption,

    goPreviousTask,
    goNextTask,
    selectTask,
    updateAnswer,
    saveResult,
    replaceResults,

    isTasksLoading,
    hasStarted,
    loadTasks,
  };
}
