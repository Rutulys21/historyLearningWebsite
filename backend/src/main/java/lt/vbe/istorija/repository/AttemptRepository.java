package lt.vbe.istorija.repository;

import lt.vbe.istorija.entity.Attempt;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AttemptRepository extends JpaRepository<Attempt, Long> {
    List<Attempt> findByTaskId(Long id);
}
