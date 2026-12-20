package lt.vbe.istorija.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.*;
/*
Exam – vienas egzaminas (lentelė exam)

Lombok: @Getter/@Setter, konstruktoriai ir @Builder sugeneruojami automatiškai.
 */
@Entity
@Getter @Setter @AllArgsConstructor @NoArgsConstructor @Builder
@Table(name = "exam")
public class Exam {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull // Java lygmenyje tikrinama ar ne null
    @Column(nullable = false) // DB lygmenyje tikrinama ar ne null
    private Integer year;

    private String title;
}
