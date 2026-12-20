package lt.vbe.istorija.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.*;



/*
TaskSource – istorinis šaltinis (lentelė task_source).

Ryšys:
Task (ManyToOne) – užduotis, kuriai šaltinis priklauso.

Lombok: @Getter/@Setter, konstruktoriai ir @Builder sugeneruojami automatiškai.
 */
@Entity
@Getter
@Setter
@NoArgsConstructor @AllArgsConstructor @Builder
@Table(name = "task_source")
public class TaskSource {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @JoinColumn(name = "task_id", nullable = false)
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JsonIgnore
    private Task task;

    @NotBlank
    @Column(nullable = false, length = 50)
    private String label;

    @Column(columnDefinition = "TEXT")
    private String title;

    @NotBlank
    @Column(nullable = false, columnDefinition = "TEXT")
    private String content;

    @NotNull
    @PositiveOrZero
    @Column(name = "display_order", nullable = false)
    @Builder.Default
    private Integer displayOrder = 0;
}
