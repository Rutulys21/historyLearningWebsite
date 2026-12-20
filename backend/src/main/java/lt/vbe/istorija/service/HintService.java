package lt.vbe.istorija.service;

import lombok.RequiredArgsConstructor;
import lt.vbe.istorija.dto.HintRequest;
import lt.vbe.istorija.dto.HintResponse;
import lt.vbe.istorija.dto.ai.AiHintResult;
import lt.vbe.istorija.entity.Task;
import org.springframework.stereotype.Service;
import lt.vbe.istorija.entity.TaskType;
import lt.vbe.istorija.utils.JSONAnswerFormatter;

@Service
@RequiredArgsConstructor

/*
AI užuominos generavimas

Pagal užduoties id užkrauna užduotį su reikalingais duomenimis (lazy inicializavimas),
perduoda ją OpenAiService ir gautą rezultatą paverčia į HintResponse dto (frontendui)
 */
public class HintService {
    private final TaskService taskService;
    private final OpenAiService openAiService;
    private final JSONAnswerFormatter jsonAnswerFormatter;

    public HintResponse generateHint(Long taskId, HintRequest request) {
        Task task = taskService.loadTaskForHint(taskId);

        HintRequest requestForAi = request;

        if(task.getType() == TaskType.OPEN) {
            String answerForAi = jsonAnswerFormatter.formatForAi(task, request.answerText(), true);

            requestForAi = new HintRequest(request.optionId(), answerForAi);
        }

        AiHintResult result = openAiService.generateHint(task, requestForAi);

        return new HintResponse(task.getId(), result.getHint());
    }
}
