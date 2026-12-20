package lt.vbe.istorija.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Entity @Getter @Setter @AllArgsConstructor @NoArgsConstructor @Builder
@Table(name = "task_answer_field")
public class TaskAnswerField {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "task_id", nullable = false)
    @JsonIgnore
    private Task task;

    @NotNull
    @Column(name = "field_key", nullable = false, length = 50)
    private String fieldKey;

    @NotNull
    @Column(nullable = false, length = 100)
    private String label;

    @NotNull
    @Column(name = "display_order", nullable = false)
    private Integer displayOrder;
}
