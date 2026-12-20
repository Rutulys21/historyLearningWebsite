package lt.vbe.istorija.dto;

/*
ExamResponse – Egzamino duomenys. Siunčiame duomenis į frontend.
 */
public record ExamResponse(
        Long id,
        Integer year,
        String title
) {
}
