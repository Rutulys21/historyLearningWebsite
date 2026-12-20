package lt.vbe.istorija.service;

import lombok.RequiredArgsConstructor;
import lt.vbe.istorija.dto.TaskDetailsResponse;
import lt.vbe.istorija.dto.TaskFilterOptionsResponse;
import lt.vbe.istorija.dto.TaskSummaryResponse;
import lt.vbe.istorija.entity.Task;
import lt.vbe.istorija.entity.TaskType;
import lt.vbe.istorija.exception.TaskNotFoundException;
import lt.vbe.istorija.utils.TaskMapper;
import lt.vbe.istorija.repository.TaskRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.List;

/*
Verslo logika Task'am: Užduočių gavimas su filtrais, pagal ID ir filtrų reikšmių sudarymas

Veikimo kelias:
TaskController -> TaskService -> TaskRepository (duomenys) + TaskMapper (Entity -> DTO)

Visi metodai tik skaito duomenis, todėl naudojame @Transactional:
transakcija reikalinga ir dėl LAZY sąrašų (options, images, sources ), be sesijos būtų LazyInitializationException;
readOnly = true pasako Hibernate/DB, kad duomenų nekeisime

 */
@Service
@RequiredArgsConstructor
public class TaskService {
    private final TaskRepository taskRepository;
    private final ExamService examService;
    private final TaskMapper taskMapper;

    // Grąžina užduočių sąrašą pagal filtrus. Bet kuris filtras gali būti null
    @Transactional(readOnly = true)
    public List<TaskSummaryResponse> getTasks(Long examId, String period, TaskType type) {
        String periodTrim = null;
        if(period != null) {
            periodTrim = period.trim();
        }
        return taskRepository.findByFilters(examId, periodTrim, type).stream().map(taskMapper::toSummaryResponse).toList();
    }

    // Grąžina vienos užduoties pilną informaciją (Details DTO).
    @Transactional(readOnly = true)
    public TaskDetailsResponse getTaskById(Long id) {
        return taskRepository.findById(id).map(taskMapper::toDetailsResponse).orElseThrow(() -> new TaskNotFoundException(id));
    }

    // Grąžina reikšmes, iš kurių frontend sudaro filtrų pasirinkimus (egzaminai, laikotarpiai, užduočių tipai)
    @Transactional(readOnly = true)
    public TaskFilterOptionsResponse getFilterOptions() {
        return new TaskFilterOptionsResponse(examService.getExams(), taskRepository.findDistinctPeriods(), Arrays.asList(TaskType.values())
        );
    }

    // Krauname lazy laukus, jie reikalingi, kad AI galėtų gauti visą informaciją apie task
    // size() inicijuoja LAZY kolekciją dar aktyvios transakcijos metu.
    @Transactional(readOnly = true)
    public Task loadTaskForHint(Long id) {
        Task task = taskRepository.findById(id).orElseThrow(() -> new TaskNotFoundException(id));

        task.getSources().size();
        task.getImages().size();

        if(task.getType() == TaskType.TEST) {
            task.getOptions().size();
        } else {
            task.getAnswerFields().size();
        }

        return task;
    }
    /*
     Užkrauna vieną užduotį atsakymo pateikimui praktikos režime.
     OPEN užduočiai iš anksto užkraunami AI vertinimui reikalingi šaltiniai ir paveikslėliai.
     Pasibaigus metodui readOnly transakcija uždaroma.
     */
    @Transactional(readOnly = true)
    public Task loadTaskForAnswerEval(Long id) {
        Task task = taskRepository.findById(id).orElseThrow(() -> new TaskNotFoundException(id));

        if(task.getType() == TaskType.OPEN) {
            task.getSources().size();
            task.getImages().size();
            task.getAnswerFields().size();
        }

        return task;
    }

    /*
    Užkrauna užduotis su filtru examId,TEST tipui užkrauname options, o OPEN tipui užkrauna šaltinius ir nuotraukas
    Pasibaigus metodui readOnly transakcija uždaroma.

    Paruošia visas egzamino užduotis pateikimui ir vertinimui.
     */
    @Transactional(readOnly = true)
    public List<Task> loadTasksForExamSubmission(Long examId) {
        List<Task> tasks = taskRepository.findByFilters(examId, null, null);

        for(Task task : tasks) {
            if(task.getType() == TaskType.TEST) {
                task.getOptions().size();
            } else {
                task.getSources().size();
                task.getImages().size();
                task.getAnswerFields().size();
            }
        }
        return tasks;
    }
}
