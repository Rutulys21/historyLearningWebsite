package lt.vbe.istorija.repository;

import lt.vbe.istorija.entity.Task;
import lt.vbe.istorija.entity.TaskType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {
    @Query("""
            SELECT t FROM Task t
            WHERE (:examId IS NULL OR t.exam.id = :examId)
            AND (:period IS NULL OR t.period = :period)
            AND (:type IS NULL OR t.type = :type)
            ORDER BY t.exam.year DESC, t.displayOrder ASC, t.id ASC
            """)
    List<Task> findByFilters(@Param("examId") Long examId, @Param("period") String period, @Param("type") TaskType type);

    @Query("""
            SELECT DISTINCT t.period FROM Task t
            WHERE t.period IS NOT NULL
            ORDER BY t.period ASC
            """)
    List<String> findDistinctPeriods();
}
