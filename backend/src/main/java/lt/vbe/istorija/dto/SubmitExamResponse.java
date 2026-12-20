package lt.vbe.istorija.dto;

import java.util.List;

/*
SubmitExamResponse - Siunčiame į frontend egzamino duomenis.
*/

public record SubmitExamResponse(
        Long examId,
        Integer earnedScore,
        Integer gradedMaxScore,
        Integer totalMaxScore,
        Integer answeredTaskCount,
        Integer totalTaskCount,
        List<SubmitAnswerResponse> evaluatedAnswers, // įvertintos užduoties DTO duomenys
        List<Long> pendingTaskIds,
        List<Long> failedEvaluationTaskIds,
        List<Long> unansweredTaskIds


) {
}
