package lt.vbe.istorija.entity;

/*
Nurodo mokinio pateikto atsakymo vertinimo būseną.
pending - išsaugota, bet dar vertinimas nebaigtas.
evaluated - išsaugota ir pateiktas vertinimas.
failed - išsaugota, bet vertinimas nepavyko.
 */
public enum AttemptEvaluationStatus {
    PENDING,
    EVALUATED,
    FAILED
}
