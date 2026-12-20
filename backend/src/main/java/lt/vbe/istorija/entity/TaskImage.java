package lt.vbe.istorija.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;
/*
TaskImage - egzamino užduoties nuotrauka (lentelė task_image)


Ryšiai:
- Task (ManyToOne) – užduotis, kuriai paveikslėlis priklauso
  Task pusėje yra OneToMany su mappedBy = "task".

Failas pats saugomas ne DB, o diske / statiniuose resursuose, DB laikomas tik kelias iki jo.

Lombok: @Getter/@Setter, konstruktoriai ir @Builder sugeneruojami automatiškai.
 */

@Entity
@Getter @Setter @AllArgsConstructor @NoArgsConstructor @Builder
@Table(name = "task_image")
public class TaskImage {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Foreign key į Task.
    // Lazy fetch: Task užkraunamas tik panaudojus getTask()
    // optional = false: ryšys privalomas JPA(Java Persistence API) lygmenyje (nullable = false tą patį užtikrina DB).
    // @JsonIgnore: apsauga, kad serializuojant entity į JSON nesusidarytų begalinis ciklas
    @NotNull
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "task_id", nullable = false)
    @JsonIgnore
    private Task task;

    @Column(name = "task_source_id")
    private Long taskSourceId;

    @NotBlank
    @Column(name = "image_path", nullable = false, length = 500)
    private String imagePath;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(name = "image_type", nullable = false, length = 30)
    @Builder.Default
    private TaskImageType imageType = TaskImageType.OTHER;

    @Column(name = "alt_text", columnDefinition = "TEXT")
    private String altText;

    @Column(columnDefinition = "TEXT")
    private String caption;

    @Column(name = "display_order", nullable = false)
    @Builder.Default
    private Integer displayOrder = 0;
}
