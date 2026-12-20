package lt.vbe.istorija.dto;

import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record HintRequest(
        @Positive
        Long optionId,
        @Size(max = 5000)
        String answerText
) {
}
