package lt.vbe.istorija.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

/*
Task - viena egzamino užduotis (lentelė task)

Ryšiai:
Exam (ManyToOne) - egzaminas, kuriam priklauso užduotis
TestTaskOption (OneToMany) – atsakymo variantai (testo tipo užduotims)
TaskImage (OneToMany) – paveikslėliai
TaskSource (OneToMany) – užduoties šaltiniai

Lombok: @Getter/@Setter, konstruktoriai ir @Builder sugeneruojami automatiškai.
 */

@Entity @Getter @Setter @AllArgsConstructor @NoArgsConstructor @Builder
@Table(name = "task")
public class Task {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Foreign key į exam
    @NotNull
    @ManyToOne
    @JoinColumn(name = "exam_id", nullable = false)
    private Exam exam;

    @NotNull
    @Enumerated(EnumType.STRING)
    private TaskType type;

    @NotBlank
    @Column(name = "task_number", nullable = false, length = 20)
    private String taskNumber;

    @NotNull
    @Column(name = "display_order", nullable = false)
    private Integer displayOrder;

    @NotNull
    @Positive
    @Column(name = "max_score", nullable = false)
    private Integer maxScore;

    @Column(name = "period_year", columnDefinition = "TEXT")
    private String period;

    @NotBlank
    @Column(nullable = false, columnDefinition = "TEXT")
    private String text;

    @Column(name = "context_text", columnDefinition = "TEXT")
    private String contextText;

    @Column(name = "correct_answer_text", columnDefinition = "TEXT")
    private String correctAnswerText;

    @Column(columnDefinition = "TEXT")
    private String explanation;

    // Atsakymo variantai
    // mappedBy = "task": ryšį valdo TestTaskOption.task laukas (ten yra FK stulpelis).
    // cascade = ALL: išsaugant/trinant Task, tas pats daroma su variantais.
    // orphanRemoval = true: pašalinus variantą iš šio sąrašo, jis ištrinamas ir iš DB.
    @OneToMany(mappedBy = "task", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("id ASC")
    @Builder.Default //Default value array, not null.
    private List<TestTaskOption> options = new ArrayList<>();

    @OneToMany(mappedBy = "task", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("displayOrder ASC, id ASC")
    @Builder.Default
    private List<TaskImage> images = new ArrayList<>();

    // Builder.default leidžia priskirti default reikšmę, kad nebūtų tiesiog null
    @OneToMany(mappedBy = "task", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("displayOrder ASC, id ASC")
    @Builder.Default
    private List<TaskSource> sources = new ArrayList<>();

    @OneToMany(mappedBy = "task")
    @OrderBy("displayOrder ASC, id ASC")
    @Builder.Default
    private List<TaskAnswerField> answerFields = new ArrayList<>();

}
