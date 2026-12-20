package lt.vbe.istorija.entity;


import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;


/*
Attempt – vienas vartotojo bandymas išspręsti užduotį (lentelė attempt).

Ryšiai:
Task (ManyToOne) – užduotis, į kurią atsakyta.
TestTaskOption (ManyToOne) – pasirinktas variantas. Pildoma tik testo tipo
  užduotims, atviroms būna null.

Atsakymas saugomas dviem būdais: selectedOption (testinis) arba submittedAnswer (atviras).

Lombok: @Getter/@Setter, konstruktoriai ir @Builder sugeneruojami automatiškai.
 */
@Entity
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Attempt {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Foreign Key į Task
    @ManyToOne
    @JoinColumn(name = "task_id", nullable = false)
    private Task task;

    // Vartotojo tekstinis atsakymas
    @Column(name = "submitted_answer", columnDefinition = "TEXT")
    private String submittedAnswer;

    // Gautas taškų skaičius, null, kol atsakymas neįvertintas
    private Integer score;

    // AI grįžtamasis ryšys atsakymui
    @Column(name = "ai_feedback", columnDefinition = "TEXT")
    private String aiFeedback;

    // Vertinimo būsena: laukiama vertinimo, įvertinta arba AI vertinimas nepavyko
    @Enumerated(EnumType.STRING)
    @Column(name = "evaluation_status", nullable = false, length = 20)
    private AttemptEvaluationStatus evaluationStatus;

    // Bandymo sukūrimo laikas, automatiškai nustatomas per prePersist
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    // Pasirinktas testinis variantas, null atviro tipo užduotim
    // Lazy fetch: nebūtinai užkrauna duomenis iš DB (atviro tipo užduotims nereikia)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "selected_option_id")
    private TestTaskOption selectedOption;

    // JPA iškviečia prieš isaugojimą į DB
    @PrePersist
    public void prePersist() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }

        if (evaluationStatus == null) {
            evaluationStatus = score == null ? AttemptEvaluationStatus.PENDING : AttemptEvaluationStatus.EVALUATED;
        }
    }
}
