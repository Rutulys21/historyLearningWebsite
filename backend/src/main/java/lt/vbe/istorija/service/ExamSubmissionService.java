package lt.vbe.istorija.service;

import lombok.RequiredArgsConstructor;
import lt.vbe.istorija.dto.ExamAnswerRequest;
import lt.vbe.istorija.dto.SubmitAnswerRequest;
import lt.vbe.istorija.dto.SubmitAnswerResponse;
import lt.vbe.istorija.dto.SubmitExamRequest;
import lt.vbe.istorija.dto.SubmitExamResponse;
import lt.vbe.istorija.entity.Task;
import lt.vbe.istorija.repository.ExamRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import lt.vbe.istorija.utils.JSONAnswerFormatter;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/*
 Koordinuoja viso egzamino atsakymų pateikimą ir rezultatų sudarymą.

 Patikrina egzamino bei pateiktų atsakymų tinkamumą, kiekvieną atsakymą
 perduoda AttemptService ir pagal vertinimo būsenas apskaičiuoja bendrą rezultatą.
 */
@Service
@RequiredArgsConstructor
public class ExamSubmissionService {

    private final ExamRepository examRepository;
    private final TaskService taskService;
    private final AttemptService attemptService;
    private final JSONAnswerFormatter jsonAnswerFormatter;

    /*
     Apdoroja vieno egzamino pateikimą.

     Užkrauna visas egzamino užduotis, patikrina frontendo atsakymus,
     pateikia kiekvieną atsakytą užduotį vertinimui ir grąžina bendrą
     egzamino rezultatą SubmitExamResponse formatu.
     */
    public SubmitExamResponse submitExam(Long examId, SubmitExamRequest request) {
        /*
         Atskirai patikriname, ar egzaminas egzistuoja.
         Tuščias užduočių sąrašas nebūtinai reikštų,
         kad neegzistuoja pats egzaminas.
         */
        if (!examRepository.existsById(examId)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Egzaminas nerastas");
        }

        /*
         Visos egzamino užduotys užkraunamos vieną kartą.
         */
        List<Task> examTasks = taskService.loadTasksForExamSubmission(examId);

        /*
         Frontendo atsiųstus atsakymus pertvarkome į:

         taskId -> ExamAnswerRequest

         Tada kiekvienos užduoties atsakymą galime greitai
         surasti pagal jos ID.
         */
        Map<Long, ExamAnswerRequest> answersByTaskId = new HashMap<>();

        for (ExamAnswerRequest answer : request.answers()) {
            ExamAnswerRequest previousAnswer = answersByTaskId.putIfAbsent(answer.taskId(), answer);

            if (previousAnswer != null) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Tai pačiai užduočiai atsakymas pateiktas daugiau nei vieną kartą");
            }
        }

        /*
         Susirenkame tik šiam egzaminui priklausančių
         užduočių ID.
         */
        Set<Long> examTaskIds = new HashSet<>();

        for (Task task : examTasks) {
            examTaskIds.add(task.getId());
        }

        /*
         Tikriname, ar vartotojas neatsiuntė kito egzamino
         užduoties ID.

         Šis patikrinimas atliekamas prieš išsaugant Attempt.
         */
        for (Long submittedTaskId : answersByTaskId.keySet()) {
            if (!examTaskIds.contains(submittedTaskId)) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Užduotis " + submittedTaskId + " nepriklauso egzaminui " + examId);
            }
        }

        validateAnswers(examTasks, answersByTaskId);

        int earnedScore = 0;
        int gradedMaxScore = 0;
        int totalMaxScore = 0;
        int answeredTaskCount = 0;

        List<SubmitAnswerResponse> evaluatedAnswers = new ArrayList<>();
        List<Long> pendingTaskIds = new ArrayList<>();
        List<Long> unansweredTaskIds = new ArrayList<>();
        List<Long> failedEvaluationTaskIds = new ArrayList<>();

        for (Task task : examTasks) {
            totalMaxScore += task.getMaxScore();

            ExamAnswerRequest examAnswer = answersByTaskId.get(task.getId());

            /*
             Jeigu taskId nėra atsiųstame sąraše,
             ši užduotis laikoma neatsakyta.
             */
            if (examAnswer == null) {
                unansweredTaskIds.add(task.getId());
                continue;
            }

            SubmitAnswerRequest answerRequest =
                    new SubmitAnswerRequest(examAnswer.optionId(), examAnswer.answerText());

            SubmitAnswerResponse result = attemptService.submitAnswer(task, answerRequest);

            answeredTaskCount++;

            // Pagal gautą vertinimo būseną užduotis įtraukiama į atitinkamą list
            switch(result.evaluationStatus()) {
                case EVALUATED -> {
                    if (result.score() == null) {
                        throw new IllegalStateException("EVALUATED atsakymas neturi balo");
                    }

                    evaluatedAnswers.add(result);
                    earnedScore += result.score();
                    gradedMaxScore += result.maxScore();
                }

                case PENDING ->  {
                    pendingTaskIds.add(task.getId());
                }

                case FAILED -> {
                    failedEvaluationTaskIds.add(task.getId());
                }
            }

        }

        return new SubmitExamResponse(
                examId,
                earnedScore,
                gradedMaxScore,
                totalMaxScore,
                answeredTaskCount,
                examTasks.size(),
                evaluatedAnswers,
                pendingTaskIds,
                failedEvaluationTaskIds,
                unansweredTaskIds
        );
    }

    /*
     Patikrina kiekvienos pateiktos užduoties atsakymo struktūrą
     prieš pradedant kurti Attempt įrašus.

     TEST užduotis privalo turėti jai priklausantį optionId,
     o OPEN užduotis privalo turėti netuščią answerText.
     */
    private void validateAnswers(List<Task> tasks, Map<Long, ExamAnswerRequest> answersByTaskId) {
        for(Task task : tasks) {
            ExamAnswerRequest answer = answersByTaskId.get(task.getId());

            if(answer == null) continue;

            switch(task.getType()) {
                case TEST -> {
                    if(answer.optionId() == null) {
                        throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Testinei užduočiai " + task.getId() + " privaloma pateikti optionId");
                    }

                    boolean optionsBelongToTestTask = task.getOptions().stream()
                            .anyMatch(option -> option.getId().equals(answer.optionId()));

                    if(!optionsBelongToTestTask) {
                        throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Pasirinktas variantas nepriklauso užduočiai " + task.getId());
                    }
                }

                case OPEN -> {
                    jsonAnswerFormatter.formatForAi(task, answer.answerText(), false);
                }
            }
        }

    }
}
