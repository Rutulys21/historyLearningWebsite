package lt.vbe.istorija.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import lt.vbe.istorija.dto.*;
import lt.vbe.istorija.entity.TaskType;
import lt.vbe.istorija.service.AttemptService;
import lt.vbe.istorija.service.TaskService;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import lt.vbe.istorija.service.HintService;

import java.util.List;


/*
Task Controller - RestController Task(Užduočių info, filtravimas) ir Attempt(Atsakymo pateikimas + vertinimas)

Paskirtis: Priima HTTP užklausas iš frontend ir grąžina duomenis JSON formatu.
Pats srautas: Frontend -> ExamController -> ExamService -> ExamRepository -> DB

@RestController A convenience annotation that is itself annotated with @Controller and @ResponseBody. (Grąžinami objektai paverčiami į JSON)
@RequestMapping yra bazinis kelias
@RequiredArgsConstructor (Lombok) sugeneruotas konstruktorius visiems final laukams.
@Validated įjungiama validacija, be šios anotacijos - Positive, Valid ir Size nebūtų tikrinami

Valid - Tikrina @RequestBody objekto DTO laukus

Endpoints /api/tasks/: (filters, {id}, {id}/attempts)
 */
@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
@Validated
public class TaskController {
    private final TaskService taskService;
    private final AttemptService attemptService;
    private final HintService hintService;

    @GetMapping
    //RequestParams not mandatory. @Validated for (Positive, Size)
    public List<TaskSummaryResponse> getTasks(
            @RequestParam(required = false) @Positive Long examId,
            @RequestParam(required = false) @Size(max = 50) String period,
            @RequestParam(required = false) TaskType type) {
        return taskService.getTasks(examId, period, type);
    }

    // Grąžina filtrų reikšmes, kad frontend galėtų sudaryti filtrų pasirinkimus
    @GetMapping("/filters")
    public TaskFilterOptionsResponse getFilterOptions() {
        return taskService.getFilterOptions();
    }

    // Grąžina vienos užduoties detalią informaciją pagal ID (@PathVariable iš URL).
    @GetMapping("/{id}")
    public TaskDetailsResponse getTaskById(@PathVariable @Positive Long id) {
        return taskService.getTaskById(id);
    }

    // Priima atsakymą (RequestBody), patikrina attemptService ir grąžina rezultatą (response)
    @PostMapping("/{id}/attempts")
    public SubmitAnswerResponse submitAnswer(@PathVariable @Positive Long id, @RequestBody @Valid SubmitAnswerRequest request) {
        return attemptService.submitAnswer(id, request);
    }
    // Gauname iš frontend HintRequest, siunčiame atgal string hint, pats metodas generuoja response
    @PostMapping("/{id}/hint")
    public HintResponse submitHint(@PathVariable @Positive Long id, @RequestBody @Valid HintRequest request) {
        return hintService.generateHint(id, request);
    }
}
