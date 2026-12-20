package lt.vbe.istorija.service;

import lombok.RequiredArgsConstructor;
import lt.vbe.istorija.dto.SubmitAnswerRequest;
import lt.vbe.istorija.dto.SubmitAnswerResponse;
import lt.vbe.istorija.dto.ai.AiEvaluationResult;
import lt.vbe.istorija.entity.*;
import lt.vbe.istorija.exception.TaskNotFoundException;
import lt.vbe.istorija.repository.AttemptRepository;
import lt.vbe.istorija.repository.TaskRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
/*
 Valdo Attempt įrašų sukūrimą ir vertinimo būsenų keitimą atskirose, trumpose duomenų bazės transakcijose.

 TEST atsakymas įvertinamas ir išsaugomas iš karto.
 OPEN atsakymas pirmiausia išsaugomas kaip PENDING, o po AI vertinimo pakeičiamas į EVALUATED arba FAILED.

 Klasė atskirta nuo AttemptService, kad išorinis OpenAI kvietimas vyktų be aktyvios DB transakcijos ir AI klaidos atveju mokinio pateiktas atsakymas nebūtų prarastas.
 */
public class AttemptPersistenceService {
    private final AttemptRepository attemptRepository;
    private final TaskRepository taskRepository;

    /*
     Testinės užduoties vertinimas ir bandymo išsaugojimas
     atliekami vienoje trumpoje DB transakcijoje.
     */
    @Transactional
    public SubmitAnswerResponse evaluateAndSaveTestAnswer(Long taskId, SubmitAnswerRequest request) {
        Task task = findTask(taskId);

        if(request.optionId() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Testinei užduočiai privaloma pateikti optionId");
        }

        TestTaskOption selectedOption = task.getOptions().stream().
                filter(option -> option.getId().equals(request.optionId()))
                .findFirst().orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Pasirinkimo variantas nepriklauso šiai užduočiai"));

        TestTaskOption correctOption = task.getOptions().stream()
                .filter(TestTaskOption::isCorrect)
                .findFirst()
                .orElseThrow(() -> new IllegalStateException("Testinė užduotis neturi teisingo atsakymo"));

        int score = selectedOption.isCorrect() ? task.getMaxScore() : 0;

        Attempt attempt = Attempt.builder()
                .task(task)
                .selectedOption(selectedOption)
                .score(score)
                .evaluationStatus(AttemptEvaluationStatus.EVALUATED)
                .build();

        Attempt savedAttempt = attemptRepository.save(attempt);

        return new SubmitAnswerResponse(
                savedAttempt.getId(),
                task.getId(),
                task.getType(),
                selectedOption.getId(),
                correctOption.getId(),
                score,
                task.getMaxScore(),
                task.getCorrectAnswerText(),
                task.getExplanation(),
                null,
                savedAttempt.getEvaluationStatus()
        );
    }

    /*
     OPEN atsakymas išsaugomas prieš kreipiantis į OpenAI.

     Pasibaigus šiam metodui transakcija užbaigiama, todėl vėliau įvykusi OpenAI klaida atsakymo neištrins.
     */
    @Transactional
    public SubmitAnswerResponse savePendingOpenAnswer(Long taskId, SubmitAnswerRequest request) {
        Task task = findTask(taskId);

        if (request.answerText() == null || request.answerText().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Privalomas tekstas - answerText"
            );
        }

        Attempt attempt = Attempt.builder()
                .task(task)
                .submittedAnswer(request.answerText().trim())
                .score(null)
                .aiFeedback(null)
                .evaluationStatus(AttemptEvaluationStatus.PENDING)
                .build();

        Attempt savedAttempt = attemptRepository.save(attempt);

        return new SubmitAnswerResponse(
                savedAttempt.getId(),
                task.getId(),
                task.getType(),
                null,
                null,
                null,
                task.getMaxScore(),
                task.getCorrectAnswerText(),
                task.getExplanation(),
                null,
                savedAttempt.getEvaluationStatus()
        );
    }

    /*
     Sėkmingai gavus AI vertinimą, PENDING Attempt papildomas
     gautais taškais ir grįžtamuoju ryšiu, o būsena pakeičiama į EVALUATED.

     Pakeitimai išsaugomi automatiškai transakcijos pabaigoje per JPA dirty checking.
     */
    @Transactional
    public SubmitAnswerResponse completeEvaluation(Long attemptId, AiEvaluationResult result) {
        Attempt attempt = findPendingOpenAttempt(attemptId);

        attempt.setScore(result.getPoints());
        attempt.setAiFeedback(result.getFeedback());
        attempt.setEvaluationStatus(AttemptEvaluationStatus.EVALUATED);

        return toOpenAnswerResponse(attempt);
    }

    /*
     Jei AI vertinimas nepavyko, išsaugotas mokinio atsakymas paliekamas DB, o Attempt būsena pakeičiama į FAILED.
     */
    @Transactional
    public SubmitAnswerResponse failEvaluation(Long attemptId) {
        Attempt attempt = findPendingOpenAttempt(attemptId);

        attempt.setScore(null);
        attempt.setAiFeedback(null);
        attempt.setEvaluationStatus(AttemptEvaluationStatus.FAILED);

        return toOpenAnswerResponse(attempt);
    }

    /*
     Suranda Attempt pagal ID ir patikrina, ar jis priklauso OPEN užduočiai ir ar vis dar PENDING būsenoje (neįvertintas).
     */
    private Attempt findPendingOpenAttempt(Long attemptId) {
        Attempt attempt = attemptRepository.findById(attemptId).orElseThrow(() -> new IllegalStateException("Bandymas nerastas: " + attemptId));

        if(attempt.getTask().getType() != TaskType.OPEN) {
            throw new IllegalStateException("AI vertinimas galimas tik OPEN užduočiai");
        }

        if(attempt.getEvaluationStatus() != AttemptEvaluationStatus.PENDING) {
            throw new IllegalStateException("Bandymas nėra PENDING būsenoje: " + attemptId);
        }

        return attempt;
    }

    //Paverčia OPEN užduoties Attempt duomenis į frontend grąžinamą SubmitAnswerResponse DTO.
    private SubmitAnswerResponse toOpenAnswerResponse(Attempt attempt) {
        Task task = attempt.getTask();

        return new SubmitAnswerResponse(
                attempt.getId(),
                task.getId(),
                task.getType(),
                null,
                null,
                attempt.getScore(),
                task.getMaxScore(),
                task.getCorrectAnswerText(),
                task.getExplanation(),
                attempt.getAiFeedback(),
                attempt.getEvaluationStatus()
        );
    }

    private Task findTask(Long taskId) {
        return taskRepository.findById(taskId).orElseThrow(() -> new TaskNotFoundException(taskId));
    }
}
