package lt.vbe.istorija.dto;

public record TaskAnswerFieldResponse(
        String fieldKey,
        String label,
        Integer displayOrder
) {
}
