import { useEffect, useRef, useState } from "react";
import { useTaskSession } from "../hooks/useTaskSession.js";
import { useTaskHints } from "../hooks/useTaskHints.js";
import { useAnswerSubmission } from "../hooks/useAnswerSubmission.js";
import { useExamSubmission } from "../hooks/useExamSubmission.js";
import { MODE, useTaskFilters } from "../hooks/useTaskFilters.js";
import TaskActionPanel from "../components/task/TaskPanel.jsx";
import ExamResults from "../components/task/ExamResults.jsx";
import TaskFilter from "../components/filters/TaskFilter.jsx";
import TaskContent from "../components/task/TaskContent.jsx";
import TaskNavigation from "../components/task/TaskNavigation.jsx";
import TaskProgress from "../components/task/TaskProgress.jsx";
import TaskSidebar from "../components/task/TaskSidebar.jsx";
import TaskRow from "../components/task/TaskRow.jsx";
import Header from "../components/headers/Header.jsx";
import ExamViewNavigation from "../components/task/ExamViewNavigation.jsx";

const EXAM_VIEW = {
  TASKS: "TASKS",
  RESULTS: "RESULTS",
};

/*
Pagrindinis užduočių sprendimo puslapis, sujungiantis praktikos ir egzamino režimus

Šis komponentas koordinuoja hookų tarpusavio veikimą ir perduoda duomenis komponentams
*/
export default function TasksPage({ onGoHome }) {
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  const {
    mode,
    filterOptions,
    filters,
    isFiltersLoading,
    isFiltersCollapsed,
    setFilters,
    changeMode,
    resetFilters,
    toggleFilters,
  } = useTaskFilters({
    onError: setError,
  });

  const {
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
  } = useTaskSession({
    onError: setError,
  });

  const {
    examResult,
    examError,
    isExamSubmitting,
    isExamFinished,
    resetExam,
    startExam,
    finishExam,
  } = useExamSubmission({
    tasks,
    answersByTaskId,
    replaceResults,
  });

  const {
    isAnswerSubmitting,
    answerError,
    submitCurrentAnswer,
    clearAnswerError,
  } = useAnswerSubmission({
    currentTask,
    currentAnswer,
    saveResult,
  });

  const {
    currentHint,
    currentHintError,
    isHintLoading,
    isCurrentHintLoading,
    resetHints,
    clearHint,
    requestTaskHint,
  } = useTaskHints(currentTaskId);

  // Praktikos arba egzamino mode
  const [activeMode, setActiveMode] = useState(null);

  const [finishedExamView, setFinishedExamView] = useState(EXAM_VIEW.RESULTS);

  const scrollAfterNavigationRef = useRef(false);

  useEffect(() => {
    if (!isExamFinished) {
      return;
    }

    document.getElementById("exam-review-top")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [isExamFinished]);

  useEffect(() => {
    if (!isCurrentTaskAvailable || !scrollAfterNavigationRef.current) {
      return;
    }

    scrollAfterNavigationRef.current = false;

    const taskTop = document.getElementById("task-top");
    if (!taskTop) {
      return;
    }

    const top = taskTop.getBoundingClientRect().top;

    if (top < 0 || top > window.innerHeight) {
      taskTop.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [currentTaskId, isCurrentTaskAvailable]);

  /*
  Pradeda naują praktikos arba egzamino užduočių sesiją.

  Pirmiausia patikrina, ar nevyksta kita asinchroninė operacija ir ar egzamino režime pasirinktas egzaminas.
  Išvalo ankstesnės sesijos, egzamino, atsakymo klaidos ir užuominų būsenas.

  Pagal pasirinktą režimą suformuojami filtrai, o užduočių užkrovimas perduodamas useTaskSession. Sėkmingai gavus užduotis nustatomas
  aktyvus sesijos režimas ir egzamino ID.
  */
  async function handleStart(selectedFilters = filters) {
    if (
      isTasksLoading ||
      isExamSubmitting ||
      isAnswerSubmitting ||
      isHintLoading
    ) {
      return;
    }

    if (mode === MODE.EXAM && !selectedFilters.examId) {
      setError("Pasirinkite egzaminą");
      return;
    }

    setActiveMode(null);
    setFinishedExamView(EXAM_VIEW.RESULTS);
    clearAnswerError();
    resetExam();
    resetHints();

    const requestFilters =
      mode === MODE.EXAM
        ? { examId: selectedFilters.examId, period: "", type: "" }
        : selectedFilters;

    setFilters(requestFilters);

    const data = await loadTasks(requestFilters);
    if (data === null) {
      return;
    }

    if (data.length > 0) {
      // collapseFilters();
      setActiveMode(mode);

      if (mode === MODE.EXAM) {
        startExam(requestFilters.examId);
      }
    }
  }

  /*
  Apdoroja dabartinės užduoties atsakymo pakeitimą.

  Pakeitus atsakymą pašalinama ankstesnė užuomina, atsakymas išsaugomas useTaskSession
  */
  function handleAnswerChange(answer) {
    if (
      !isCurrentTaskAvailable ||
      isAnswerSubmitting ||
      isExamFinished ||
      isExamSubmitting
    ) {
      return;
    }

    const taskId = currentTask.id;

    clearHint(taskId);

    updateAnswer(taskId, answer);

    clearAnswerError();
  }

  /*
  Užuomina dabar pasirinktai užduočiai

  Užuominos leidžiamos tik praktikos režime, kartu perduodamas mokinio dabartinis atsakymas
  */
  async function handleRequestHint() {
    if (
      !isCurrentTaskAvailable ||
      activeMode !== MODE.PRACTICE ||
      isExamFinished ||
      isHintLoading ||
      isAnswerSubmitting ||
      isExamSubmitting ||
      currentHint !== null
    ) {
      return;
    }
    const taskId = currentTask.id;
    const answer = answersByTaskId[taskId];

    await requestTaskHint(taskId, answer);
  }

  function handleSelectTask(index) {
    if (isCurrentTaskLoading || isExamSubmitting) {
      return;
    }

    scrollAfterNavigationRef.current = false;
    selectTask(index);
  }

  const canGoPrevious =
    !isCurrentTaskLoading && !isExamSubmitting && currentIndex > 0;

  const canGoNext =
    !isCurrentTaskLoading &&
    !isExamSubmitting &&
    currentIndex < tasks.length - 1;

  const showFinishButton =
    activeMode === MODE.EXAM &&
    !isExamFinished &&
    tasks.length > 0 &&
    currentIndex === tasks.length - 1;

  const canFinishExam =
    isCurrentTaskAvailable &&
    !isExamSubmitting &&
    !isAnswerSubmitting &&
    !isExamFinished;

  const nextButtonLabel = showFinishButton
    ? isExamSubmitting
      ? "Pateikiama..."
      : "Baigti egzaminą"
    : "Toliau";

  const showNextButton = showFinishButton || currentIndex < tasks.length - 1;

  /*
  Pagal užduoties tipą nustato, ar dabartinis atsakymas užpildytas, 
  ir paruošia atsakymo pateikimo mygtuko būseną bei tekstą.
  */
  const hasCurrentAnswer =
    currentTask?.type === "TEST"
      ? currentAnswer?.optionId != null
      : Boolean(currentAnswer?.answerText?.trim());

  const currentEvaluationStatus = currentResult?.evaluationStatus;

  const isCurrentEvaluationFinished =
    currentEvaluationStatus === "EVALUATED" ||
    currentEvaluationStatus === "PENDING";

  const submitAnswerLabel = isAnswerSubmitting
    ? currentTask?.type === "OPEN"
      ? "Vertinama..."
      : "Tikrinama..."
    : currentEvaluationStatus === "FAILED"
      ? "Bandyti vertinti dar kartą"
      : currentEvaluationStatus === "EVALUATED"
        ? "Atsakymas įvertintas"
        : "Tikrinti atsakymą";

  const searchText = search.trim().toLocaleLowerCase("lt");
  const visibleExams = (filterOptions?.exams ?? []).filter((exam) => {
    const examText = `${exam.year} ${exam.title}`.toLocaleLowerCase("lt");

    return examText.includes(searchText);
  });

  const hasPracticeFilters =
    mode === MODE.PRACTICE &&
    Boolean(filters.examId || filters.period || filters.type);

  const selectedExam = filterOptions?.exams.find(
    (exam) => String(exam.id) === filters.examId,
  );

  const taskTypeLabels = {
    TEST: "Testinės užduotys",
    OPEN: "Atvirojo tipo užduotys",
  };

  const practiceTitle = [
    selectedExam ? `${selectedExam.year} m. egzaminas` : "Visi egzaminai",
    filters.period ? "laikotarpis " + filters.period : "",
    taskTypeLabels[filters.type],
  ]
    .filter(Boolean)
    .join(" / ");

  const isStartDisabled =
    isFiltersLoading ||
    isTasksLoading ||
    isAnswerSubmitting ||
    isExamSubmitting ||
    isHintLoading;

  const isSolving = tasks.length > 0;

  function handleGoHome() {
    if (isStartDisabled) {
      return;
    }

    if (isSolving && !isExamFinished) {
      const confirmed = window.confirm(
        "Grįžti į pradžią? Dabartinė sesija bus uždaryta, o jos atsakymai ir rezultatai šiame lange bus išvalyti.",
      );

      if (!confirmed) {
        return;
      }
    }

    onGoHome();
    window.scrollTo(0, 0);
  }

  const isResultsView =
    isExamFinished && finishedExamView === EXAM_VIEW.RESULTS;
  const showTasksView = !isExamFinished || finishedExamView === EXAM_VIEW.TASKS;

  return (
    <div className="min-h-screen bg-gray-100 font-serif">
      <Header onClick={handleGoHome} disabled={isStartDisabled} />

      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <div>
          {!isFiltersLoading && !isSolving && (
            <TaskFilter
              options={filterOptions}
              filters={filters}
              mode={mode}
              onModeChange={changeMode}
              onChange={setFilters}
              onReset={resetFilters}
              isLoading={isStartDisabled}
              isCollapsed={isFiltersCollapsed}
              onToggle={toggleFilters}
              search={search}
              onSearchChange={setSearch}
            />
          )}

          {!isFiltersLoading && tasks.length === 0 && (
            <section
              aria-labelledby="exam-list-title"
              className="mt-6 border border-gray-200 bg-white"
            >
              <div className="border-b border-gray-200 px-4 py-4">
                <h2
                  id="exam-list-title"
                  className="text-lg font-semibold text-gray-900 text-sty"
                >
                  {hasPracticeFilters
                    ? "Kartojimo rinkinys"
                    : "Istorijos egzaminai"}
                </h2>
              </div>

              <ul>
                {hasPracticeFilters ? (
                  <TaskRow
                    title={practiceTitle}
                    description="Užduotys pagal pasirinktus filtrus"
                    actionLabel="Pradėti kartojimą"
                    onStart={() => handleStart()}
                    disabled={isStartDisabled}
                  />
                ) : (
                  visibleExams.map((exam) => (
                    <TaskRow
                      key={exam.id}
                      title={exam.title}
                      description={
                        mode === MODE.EXAM
                          ? `${exam.year} m. · Pilnas egzaminas`
                          : `${exam.year} m. · Visos egzamino užduotys kartojimui`
                      }
                      actionLabel={
                        mode === MODE.EXAM
                          ? "Pradėti egzaminą"
                          : "Pradėti kartojimą"
                      }
                      onStart={() => {
                        handleStart({
                          examId: String(exam.id),
                          period: "",
                          type: "",
                        });
                      }}
                      disabled={
                        isTasksLoading ||
                        isAnswerSubmitting ||
                        isExamSubmitting ||
                        isHintLoading
                      }
                    />
                  ))
                )}
              </ul>

              {!hasPracticeFilters && visibleExams.length === 0 && (
                <p className="px-4 py-8 text-sm text-gray-600">
                  Egzaminų nerasta
                </p>
              )}
            </section>
          )}

          {error && (
            <div role="alert" className="">
              {error}
            </div>
          )}

          {isTasksLoading && (
            <p className="mt-6 text-center text-gray-600">Užduotys kraunamos</p>
          )}

          {hasStarted && !isTasksLoading && !error && tasks.length === 0 && (
            <div className="mt-6 rounded-lg border border-gray-200 bg-white p-6 text-center">
              <p className="font-medium text-gray-800">Užduočių nerasta</p>
              <p className="mt-1 text-sm text-gray-600">
                Pabandykite pasirinkti kitus filtrus
              </p>
            </div>
          )}
          {tasks.length > 0 && isExamFinished && (
            <div id="exam-review-top" className="scroll-mt-4">
              <ExamViewNavigation
                isResultsView={isResultsView}
                onShowTasks={() => setFinishedExamView(EXAM_VIEW.TASKS)}
                onShowResults={() => setFinishedExamView(EXAM_VIEW.RESULTS)}
                onGoHome={handleGoHome}
              />
            </div>
          )}
          {tasks.length > 0 && isResultsView && (
            <div id="exam-results" className="scroll-mt-4">
              <ExamResults
                result={examResult}
                tasks={tasks}
                resultsByTaskId={resultsByTaskId}
              />
            </div>
          )}
          {tasks.length > 0 && showTasksView && (
            <section className="mt-6 grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
              <TaskSidebar
                tasks={tasks}
                currentIndex={currentIndex}
                answersByTaskId={answersByTaskId}
                resultsByTaskId={resultsByTaskId}
                lastCheckedResultByTaskId={lastCheckedResultByTaskId}
                examResult={examResult}
                onSelect={handleSelectTask}
                isLoading={isCurrentTaskLoading || isExamSubmitting}
                isPracticeMode={activeMode === MODE.PRACTICE}
              />

              <div id="task-top" className="min-w-0 scroll-mt-4">
                <p className="mb-1 text-base font-medium text-gray-600">
                  {activeMode === MODE.EXAM
                    ? (selectedExam?.title ?? "Egzaminas")
                    : `Kartojimo rinkinys · ${practiceTitle}`}
                </p>
                <TaskProgress current={currentIndex + 1} total={tasks.length} />
                <div className="relative">
                  {currentTask ? (
                    <fieldset
                      disabled={
                        isAnswerSubmitting ||
                        isExamSubmitting ||
                        isExamFinished ||
                        !isCurrentTaskAvailable ||
                        isHintLoading
                      }
                      className={`min-w-0 transition-opacity duration-150 ${
                        isCurrentTaskAvailable ? "opacity-100" : "opacity-50"
                      }`}
                    >
                      <TaskContent
                        key={currentTask.id}
                        task={currentTask}
                        answer={answersByTaskId[currentTask.id] ?? null}
                        onAnswerChange={handleAnswerChange}
                      />
                    </fieldset>
                  ) : (
                    <div
                      role="status"
                      className="flex min-h-80 items-center justify-center rounded-xl border border-gray-200 bg-white p-6"
                    >
                      <p className="text-gray-600">Užduotis kraunama...</p>
                    </div>
                  )}
                  {currentTask && !isCurrentTaskAvailable && !error && (
                    <p
                      role="status"
                      className="absolute right-4 top-4 rounded-lg bg-white px-3 py-2 text-sm text-gray-600 shadow"
                    >
                      Kraunama kita užduotis...
                    </p>
                  )}
                </div>

                {isCurrentTaskAvailable &&
                  (activeMode === MODE.PRACTICE || isExamFinished) && (
                    <TaskActionPanel
                      showSubmitControls={
                        activeMode === MODE.PRACTICE && !isExamFinished
                      }
                      onSubmit={submitCurrentAnswer}
                      isSubmitDisabled={
                        isAnswerSubmitting ||
                        !hasCurrentAnswer ||
                        isCurrentEvaluationFinished ||
                        isHintLoading
                      }
                      submitLabel={submitAnswerLabel}
                      answerError={answerError}
                      showHintControls={
                        activeMode === MODE.PRACTICE && !isExamFinished
                      }
                      onHintRequest={handleRequestHint}
                      isHintRequestDisabled={
                        isHintLoading ||
                        isAnswerSubmitting ||
                        isExamSubmitting ||
                        currentHint !== null
                      }
                      isHintLoading={isCurrentHintLoading}
                      hint={currentHint}
                      hintError={currentHintError}
                      task={currentTask}
                      result={currentResult}
                      examResult={examResult}
                      correctOption={correctOption}
                    />
                  )}

                <TaskNavigation
                  canGoPrevious={canGoPrevious}
                  canGoNext={showFinishButton ? canFinishExam : canGoNext}
                  onPrevious={() => {
                    scrollAfterNavigationRef.current = true;
                    goPreviousTask();
                  }}
                  onNext={
                    showFinishButton
                      ? finishExam
                      : () => {
                          scrollAfterNavigationRef.current = true;
                          goNextTask();
                        }
                  }
                  nextLabel={nextButtonLabel}
                  showNext={showNextButton}
                />
                {examError && (
                  <p role="alert" className="mt-3 text-red-600">
                    {examError}
                  </p>
                )}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
