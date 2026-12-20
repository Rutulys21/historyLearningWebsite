package lt.vbe.istorija.dto;

import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

/*
SubmitAnswerRequest – Vienos užduoties atsakymas. Gauname iš frontend.

Atsakymas testinis arba atviras (optionId, answerText)
Validacija per @Valid (viduje Controller)
 */
public record SubmitAnswerRequest(
        @Positive
        Long optionId,
        @Size(max = 5000)
        String answerText
) {

}
