package lt.vbe.istorija.utils;

import lt.vbe.istorija.exception.AiException;
import lt.vbe.istorija.service.SemanticSimilarityService;
import lt.vbe.istorija.entity.Task;
import lt.vbe.istorija.entity.TaskAnswerField;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;
import tools.jackson.core.JacksonException;
import tools.jackson.core.StreamReadFeature;
import tools.jackson.databind.DeserializationFeature;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;


import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Component
public class JSONAnswerFormatter {
    // Pasikartojantys JSON raktai ir papildomi duomenys po objekto atmetami
    private final JsonMapper jsonMapper = JsonMapper.builder()
            .enable(StreamReadFeature.STRICT_DUPLICATE_DETECTION).
            enable(DeserializationFeature.FAIL_ON_TRAILING_TOKENS).build();
    /*
      Vieno lauko atsakymas paliekamas tekstinis, o kelių laukų atsakymas tikrinamas pagal DB aprašytus laukus
      Ai Modeliui perduodami jų raktai, pavadinimai ir reikšmės
      allowEmptyText leidžia prašyti užuominos neįvedus atsakymo reikšmės
     */
    public String formatForAi(Task task, String answerText, boolean allowEmptyText) {
        String text = answerText == null ? "" : answerText.trim();

        List<TaskAnswerField> fields = task.getAnswerFields();

        if(fields.size() <= 1) {
            if(!allowEmptyText && text.isBlank()) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Įrašykite atsakymą");
            }
            return text;
        }

        JsonNode answers;

        try {
            answers = text.isBlank()
                    ? jsonMapper.createObjectNode()
                    : jsonMapper.readTree(text);
        } catch (JacksonException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Netinkamas atsakymo JSON formatas", exception);
        }

        if(answers == null || !answers.isObject()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Kelių laukų atsakymas turi būti JSON objektas");
        }

        Set<String> allowedKeys = fields.stream()
                .map(TaskAnswerField::getFieldKey)
                .collect(Collectors.toSet());

        for(String key : answers.propertyNames()) {
            if (!allowedKeys.contains(key)) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Užduočiai nepriklausantis atsakymo laukas: " + key);
            }
        }

        List<Map<String, String>> formattedFields = new ArrayList<>();
        boolean hasAnswer = false;

        // Laukų duomenys imami iš DB. Klientas pateikia tik atsakymų reikšmes;
        for(TaskAnswerField field : fields) {
            JsonNode value = answers.get(field.getFieldKey());

            if (value != null && !value.isString()) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Lauko reikšmė turi būti tekstas: " + field.getFieldKey());
            }

            String answer = value == null ? "" : value.asString().trim();

            if(!answer.isBlank()) {
                hasAnswer = true;
            }

            formattedFields.add(Map.of(
                  "fieldKey", field.getFieldKey(),
                  "label", field.getLabel(),
                  "answer", answer
            ));
        }

        if (!allowEmptyText && !hasAnswer) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Įrašykite bent vieną atsakymą");
        }


        return jsonMapper.writeValueAsString(formattedFields);
    }

    /*
      Semantiniam palyginimui sujungiami tik užpildytų laukų pavadinimus ir atsakymus.
      Tušti laukai neįtraukiami, kad jų pavadinimai nesudarytų papildomo palyginamo teksto.
     */
    public String formatForSimilarity(Task task, String answerForAi) {
        if(task.getAnswerFields().size() <= 1) {
            return answerForAi;
        }

        try{
            JsonNode fields = jsonMapper.readTree(answerForAi);

            if (fields == null || !fields.isArray()) {
                throw new AiException(
                        "Netinkama paruošto atsakymo struktūra"
                );
            }

            List<String> parts = new ArrayList<>();

            for(JsonNode field : fields) {
                String answer = field.get("answer").asString().trim();

                if(!answer.isBlank()) {
                    String label = field.get("label").asString();

                    parts.add(label + ": " + answer);
                }
            }

            return String.join("\n", parts);
        } catch (JacksonException exception) {
            throw new AiException("Nepavyko paruošti atsakymo semantiniam palyginimui", exception);
        }
    }
}
