package lt.vbe.istorija.dto;

import lt.vbe.istorija.entity.AttemptEvaluationStatus;
import lt.vbe.istorija.entity.TaskType;

/*
SubmitAnswerResponse - Siunčiame į frontend vienos užduoties duomenis (įvertinimą, paaiškinimą...)
 */

public record SubmitAnswerResponse(
        Long attemptId,
        Long taskId,
        TaskType taskType,
        Long selectedOptionId,
        Long correctOptionId,
        Integer score,
        Integer maxScore,
        String correctAnswerText,
        String explanation,
        String aiFeedback,
        AttemptEvaluationStatus evaluationStatus
) {

}
