package lt.vbe.istorija.utils;

import lt.vbe.istorija.dto.*;
import lt.vbe.istorija.entity.Exam;
import lt.vbe.istorija.entity.Task;
import org.springframework.stereotype.Component;

import java.util.List;


/*
TaskMapper Entity į DTO (data transfer object) konvertavimas (Pagalbinė klasė)

Service sluoksnis dirba su Entity, o į frontend siunčiami tik DTO. Naudojama viduje TaskService

@Component - Spring sukuria vieną šios klasės objektą ir įterpia ten, kur reikia dependancy injection.
 */

@Component
public class TaskMapper {
    /*
    Užduotis sutrumpinta, be paveikslėlių, šaltinių.
     */
    public TaskSummaryResponse toSummaryResponse(Task task) {
        return new TaskSummaryResponse(
                task.getId(),
                toExamResponse(task.getExam()),
                task.getTaskNumber(),
                task.getMaxScore(),
                task.getType(),
                task.getPeriod(),
                task.getText()
        );
    }

    // Pilna užduotis sprendimo langui, su paveikslėliais, variantais ir šaltiniais.
    public TaskDetailsResponse toDetailsResponse(Task task) {
        List<TaskOptionResponse> options = task.getOptions().stream()
                .map(option -> new TaskOptionResponse(option.getId(), option.getText())).toList();

        List<TaskImageResponse> images = task.getImages().stream()
                .map(image -> new TaskImageResponse(
                        image.getId(),
                        image.getImagePath(),
                        image.getImageType(),
                        image.getAltText(),
                        image.getCaption(),
                        image.getDisplayOrder(),
                        image.getTaskSourceId()
                )).toList();

        List<TaskSourceResponse> sources = task.getSources().stream()
                .map(source -> new TaskSourceResponse(
                        source.getId(),
                        source.getLabel(),
                        source.getTitle(),
                        source.getContent(),
                        source.getDisplayOrder()
                )).toList();

        List<TaskAnswerFieldResponse> answerFields = task.getAnswerFields().stream()
                .map(answerField -> new TaskAnswerFieldResponse(
                        answerField.getFieldKey(),
                        answerField.getLabel(),
                        answerField.getDisplayOrder()
                )).toList();

        return new TaskDetailsResponse(
                task.getId(),
                toExamResponse(task.getExam()),
                task.getTaskNumber(),
                task.getMaxScore(),
                task.getType(),
                task.getPeriod(),
                task.getText(),
                task.getContextText(),
                images,
                options,
                sources,
                answerFields
        );
    }

    // Exam entity -> ExamResponse
    public ExamResponse toExamResponse(Exam exam) {
        return new ExamResponse(exam.getId(), exam.getYear(), exam.getTitle());
    }
}
