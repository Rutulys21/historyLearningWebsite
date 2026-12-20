package lt.vbe.istorija.dto.ai;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class AiEvaluationResult {
    private int points;
    private String feedback;
    private Boolean failedEvaluation;
}
