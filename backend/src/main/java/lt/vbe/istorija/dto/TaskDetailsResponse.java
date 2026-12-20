package lt.vbe.istorija.dto;

import lt.vbe.istorija.entity.TaskType;

import java.util.List;

/*
TaskDetailsResponse – Pilna vienos užduoties informacija. Siunčiame duomenis į frontend.

Laukai (exam, images, options, sources) yra atskiri DTO, todėl frontend gauna įdėtą JSON struktūrą.
 */

public record TaskDetailsResponse(
        Long id,
        ExamResponse exam, // egzaminas, kuriam priklauso užduotis
        String taskNumber,
        Integer maxScore,
        TaskType type,
        String period,
        String text,
        String contextText,
        List<TaskImageResponse> images,        // užduoties paveikslėliai (gali būti empty sąrašas)
        List<TaskOptionResponse> options,      // atsakymų variantai (tik testo tipo užduotims)
        List<TaskSourceResponse> sources,       // šaltiniai, pateikiami prie užduoties (gali būti empty sąrašas)
        List<TaskAnswerFieldResponse> answerFields
) {
}
