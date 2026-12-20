package lt.vbe.istorija.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

/*
ExamAnswerRequest – vieno egzamino užduoties atsakymas. Gauname iš frontend.

Atsakymas testinis arba atviras (optionId, answerText)
Validacija per @Valid (viduje Controller)
 */
public record ExamAnswerRequest(
        @NotNull
        @Positive
        Long taskId,

        @Positive
        Long optionId,

        @Size(max = 5000)
        String answerText
) {
}
