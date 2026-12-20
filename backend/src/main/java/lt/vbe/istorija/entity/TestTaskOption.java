package lt.vbe.istorija.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;


/*
TestTaskOption – atsakymo variantas testo tipo užduočiai (lentelė test_task_option).

Ryšys:
Task (ManyToOne) – užduotis, kuriai variantas priklauso

Čia saugoma isCorrect ir duomenys siunčiami į frontend

Lombok: @Getter/@Setter, konstruktoriai ir @Builder sugeneruojami automatiškai.
 */

@Entity
@Getter
@Setter @NoArgsConstructor @AllArgsConstructor @Builder
@Table(name = "test_task_option")
public class TestTaskOption {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "task_id", nullable = false)
    @JsonIgnore
    private Task task;

    @NotBlank
    @Column(nullable = false, columnDefinition = "TEXT")
    private String text;

    @Column(name = "is_correct", nullable = false)
    private boolean isCorrect;

}
