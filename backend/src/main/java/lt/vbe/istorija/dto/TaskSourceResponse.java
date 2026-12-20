package lt.vbe.istorija.dto;

/*
TaskSourceResponse – istorinis šaltinis, pateikiamas prie užduoties.
 */

public record TaskSourceResponse(
        Long id,
        String label,
        String title,
        String content,
        Integer displayOrder
) {
}
