package lt.vbe.istorija.dto;

import lt.vbe.istorija.entity.TaskType;

import java.util.List;

/*
TaskFilterOptionsResponse – galimos filtrų reikšmės užduočių sąrašo filtrams frontende.
 */

public record TaskFilterOptionsResponse(
        List<ExamResponse> exams, // egzaminų duomenys
        List<String> periods,
        List<TaskType> types
) {
}
