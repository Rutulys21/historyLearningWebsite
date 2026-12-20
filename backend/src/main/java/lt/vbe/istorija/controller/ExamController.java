package lt.vbe.istorija.controller;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Positive;
import lombok.RequiredArgsConstructor;
import lt.vbe.istorija.dto.ExamResponse;
import lt.vbe.istorija.dto.SubmitExamRequest;
import lt.vbe.istorija.dto.SubmitExamResponse;
import lt.vbe.istorija.service.ExamService;
import lt.vbe.istorija.service.ExamSubmissionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;


/*
ExamController - REST Controller
Priima HTTP užklausas iš frontend (kol kas localhost::5173) ir grąžina duomenis JSON formatu.
Pats srautas: Frontend -> ExamController -> ExamService -> ExamRepository -> DB

@RestController A convenience annotation that is itself annotated with @Controller and @ResponseBody. (Grąžinami objektai paverčiami į JSON)
@RequestMapping yra bazinis kelias
@RequiredArgsConstructor (Lombok) sugeneruotas konstruktorius visiems final laukams.
 */
@RestController
@RequestMapping("/api/exams")
@RequiredArgsConstructor
public class ExamController {
    private final ExamService examService;
    private final ExamSubmissionService examSubmissionService;

    /*
    Grąžina visų egzaminų sąrašą, surikiuota pagal metus, visi egzaminai pateikiami kaip ExamResponse dto.
    Automatiškai paverčiama į JSON masyvą.
     */
    @GetMapping
    public List<ExamResponse> getExams() {
        return examService.getExams();
    }

    /*
    Gauna vieno egzamino atsakymus iš frontend, juos įvertina, išsaugo bandymus ir grąžina bendrą rezultatą, pateikiama SubmitExamResponse dto
    id gaunamas iš url, request sukuriamas iš JSON Request
     */
    @PostMapping("/{id}/submissions")
    public SubmitExamResponse submitExam(@PathVariable @Positive Long id, @Valid @RequestBody SubmitExamRequest request) {
        return examSubmissionService.submitExam(id, request);
    }
}