package lt.vbe.istorija.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import lt.vbe.istorija.dto.SubmitAnswerRequest;
import lt.vbe.istorija.dto.SubmitAnswerResponse;
import lt.vbe.istorija.dto.ai.AiEvaluationResult;
import lt.vbe.istorija.entity.Task;
import lt.vbe.istorija.exception.AiException;
import org.springframework.stereotype.Service;
import lt.vbe.istorija.utils.JSONAnswerFormatter;
import org.springframework.beans.factory.annotation.Value;

@Service
@RequiredArgsConstructor
@Slf4j

/*
 Vienos užduoties atsakymo pateikimas ir vertinimas.

 Pagal užduoties tipą TEST atsakymą perduoda įvertinti ir išsaugoti DB, o OPEN atsakymą pirmiausia išsaugo kaip PENDING, tada kreipiasi į OpenAI
 ir pagal rezultatą užbaigia vertinimą kaip EVALUATED arba FAILED.
 */
public class AttemptService {

    private final TaskService taskService;
    private final AttemptPersistenceService attemptPersistenceService;
    private final OpenAiService openAiService;
    private final JSONAnswerFormatter jsonAnswerFormatter;
    private final SemanticSimilarityService semanticSimilarityService;

    @Value("${openai.semantic-similarity-enabled}")
    private boolean semanticSimilarityEnabled;

    public SubmitAnswerResponse submitAnswer(Long taskId, SubmitAnswerRequest request) {
        Task task = taskService.loadTaskForAnswerEval(taskId);

        return submitAnswer(task, request);
    }

    /*
     Naudoja ExamSubmissionService.

     Šis metodas koordinuoja veiksmus, bet pats neatidaro duomenų bazės transakcijos.
     */
    public SubmitAnswerResponse submitAnswer(Task task, SubmitAnswerRequest request) {
        return switch (task.getType()) {
            case TEST -> attemptPersistenceService.evaluateAndSaveTestAnswer(task.getId(), request);
            case OPEN -> evaluateOpenAnswer(task, request);
        };
    }

    /*
     Pirmiausia mokinio atsakymas išsaugomas kaip PENDING.

     savePendingOpenAnswer() turi atskirą transakciją, todėl pasibaigus metodui atsakymas jau yra patikimai įrašytas DB.
     */
    private SubmitAnswerResponse evaluateOpenAnswer(Task task, SubmitAnswerRequest request) {
        // Pirmiausia patikrinama mokinio pateikto atsakymo struktūra.
        String answerForAi = jsonAnswerFormatter.formatForAi(task, request.answerText(), false);
        // DB išsaugomas pradinis mokinio atsakymas.
        SubmitAnswerResponse pendingResponse = attemptPersistenceService.savePendingOpenAnswer(task.getId(), request);

        Double similarity = null;
        String semanticStatus = "DISABLED";

        // Nepavykus gauti semantinio signalo mokinio atsakymas toliau vertinimas pagal įprastą LLM užklausą
        if(semanticSimilarityEnabled) {
            try {
                String textForSimilarity = jsonAnswerFormatter.formatForSimilarity(task, answerForAi);

                similarity = semanticSimilarityService.calculateSimilarity(textForSimilarity, task.getCorrectAnswerText());

                semanticStatus = "AVAILABLE";
            } catch (AiException exception) {
                semanticStatus = "UNAVAILABLE";
            }
        }

        try {
            /*
             OpenAI kvietimas vyksta be aktyvios DB transakcijos.

             Task šaltiniai ir paveikslėliai jau buvo užkrauti
             TaskService readOnly transakcijoje.
             */
            AiEvaluationResult evaluation = openAiService.evaluateAnswer(task, answerForAi, similarity);

            SubmitAnswerResponse response = attemptPersistenceService.completeEvaluation(pendingResponse.attemptId(), evaluation);

            return response;

        } catch (AiException exception) {
            /*
             Atsakymas lieka DB, score lieka null, o būsena pakeičiama į FAILED.
            */
            return attemptPersistenceService.failEvaluation(pendingResponse.attemptId());
        }
    }
}
