package lt.vbe.istorija.service;

import com.openai.client.OpenAIClient;
import com.openai.errors.OpenAIException;
import com.openai.models.embeddings.Embedding;
import com.openai.models.embeddings.EmbeddingCreateParams;
import lombok.Getter;
import lt.vbe.istorija.exception.AiException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SemanticSimilarityService {
    private final OpenAIClient openAiClient;
    @Getter
    private final String embeddingModel;

    public SemanticSimilarityService(OpenAIClient openAiClient, @Value("${openai.embedding-model}") String embeddingModel) {
        this.openAiClient = openAiClient;
        this.embeddingModel = embeddingModel;
    }


    // Viena API užklausa gauna įvesties ir oficialaus atsakymo vektorius
    public double calculateSimilarity(String inputText, String refText) {
        if(inputText == null || inputText.isBlank() || refText == null || refText.isBlank()) {
            throw new AiException("Panašumui apskaičiuoti reikia 2 tekstų");
        }

        try {
            EmbeddingCreateParams params = EmbeddingCreateParams.builder()
                    .model(embeddingModel)
                    .inputOfArrayOfStrings(List.of(inputText.trim(), refText.trim()))
                    .encodingFormat(EmbeddingCreateParams.EncodingFormat.FLOAT).build();

            List<Embedding> embeddings = openAiClient.embeddings().create(params).data();

            if(embeddings.size() != 2) {
                throw new AiException(
                        "API negrąžino dviejų tekstų vektorių"
                );
            }
            // Vektoriai priskiriami tekstams pagal API grąžintą indeksą.
            List<Float> inputVector = embeddings.stream()
                    .filter(embedding -> embedding.index() == 0)
                    .findFirst()
                    .orElseThrow(() -> new AiException("Negautas įvesto atsakymo vektorius"))
                    .embedding();

            List<Float> referenceVector = embeddings.stream()
                    .filter(embedding -> embedding.index() == 1)
                    .findFirst()
                    .orElseThrow(() -> new AiException("Negautas oficialaus atsakymo vektorius"))
                    .embedding();

            return cosineSimilarity(inputVector, referenceVector);
        } catch (OpenAIException exception) {
            throw new AiException("Nepavyko gauti tekstų vektorių", exception);
        }
    }


    // Apskaičiuoja vektorių skaliarinės sandaugos ir normų sandaugos santykį
    private double cosineSimilarity(List<Float> first, List<Float> second) {
        if (first.isEmpty() || first.size() != second.size()) {
            throw new AiException("Vektoriai turi būti netušti ir vienodo ilgio");
        }

        double dotProduct = 0;
        double firstSquaredLength = 0;
        double secondSquaredLength = 0;

        for (int i = 0; i < first.size(); i++) {
            double firstValue = first.get(i);
            double secondValue = second.get(i);

            dotProduct += firstValue * secondValue;
            firstSquaredLength += firstValue * firstValue;
            secondSquaredLength += secondValue * secondValue;
        }

        if (firstSquaredLength == 0 || secondSquaredLength == 0) {
            throw new AiException("Negalima palyginti nulinio ilgio vektoriaus");
        }

        double similarity = dotProduct / (Math.sqrt(firstSquaredLength) * Math.sqrt(secondSquaredLength));

        if (!Double.isFinite(similarity)) {
            throw new AiException("Apskaičiuota netinkama panašumo reikšmė (ne float)");
        }

        // Apsauga nuo intervalo viršijimo dėl skaičių tikslumo.
        return Math.max(-1.0, Math.min(1.0, similarity));
    }

}
