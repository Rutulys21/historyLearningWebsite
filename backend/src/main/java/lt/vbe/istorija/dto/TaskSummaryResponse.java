package lt.vbe.istorija.dto;

import lt.vbe.istorija.entity.TaskType;

/*
TaskSummaryResponse – sutrumpinta užduoties informacija sąrašui.
Pilna versija (su paveikslėliais, variantais ir šaltiniais) yra TaskDetailsResponse.
 */

public record TaskSummaryResponse(
        Long id,
        ExamResponse exam, //Egzamino duomenys
        String taskNumber,
        Integer maxScore,
        TaskType type,
        String period,
        String text
) {
}
