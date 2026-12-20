package lt.vbe.istorija.service;

import lombok.RequiredArgsConstructor;
import lt.vbe.istorija.dto.ExamResponse;
import lt.vbe.istorija.utils.TaskMapper;
import lt.vbe.istorija.repository.ExamRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/*
ExamService – verslo logika egzaminams: egzaminų sąrašo gavimas.

Srautas:
ExamController → ExamService → ExamRepository (duomenys) + TaskMapper (Entity → DTO)

Šį servisą kviečia ne tik ExamController, bet ir TaskService (filtrų sąrašui gauti)
 */

@Service
@RequiredArgsConstructor
public class ExamService {
    private final ExamRepository examRepository;
    private final TaskMapper taskMapper;

    /* Grąžina visus egzaminus, naujausi pirmi (pagal metus mažėjančia tvarka), čia tik nuskaitomi duomenys (readonly = true) */
    @Transactional(readOnly = true)
    public List<ExamResponse> getExams() {
        return examRepository.findAllByOrderByYearDesc().stream().map(taskMapper::toExamResponse).toList();
    }
}
