package lt.vbe.istorija.exception;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.ConstraintViolationException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.HandlerMethodValidationException;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;

/*
 GlobalExceptionHandler – globally apdoroja REST controllerių išmestas klaidas ir grąžina ApiErrorResponse dto.

 @Slf4j suteikia log objektą klaidoms registruoti.
 @RestControllerAdvice leidžia šiuos handlerius taikyti visiems REST controlleriams.
 */
@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    //Kai užduotis nerandama, grąžina HTTP 404 Not Found.
    @ExceptionHandler(TaskNotFoundException.class)
    public ResponseEntity<ApiErrorResponse> handleTaskNotFound(TaskNotFoundException exception, HttpServletRequest request) {
        return buildResponse(HttpStatus.NOT_FOUND, exception.getMessage(), request, Map.of());
    }

    /*
     Apdoroja netinkamą @RequestBody DTO validaciją.
     Surenka laukų klaidas ir grąžina HTTP 400 Bad Request.
     */
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiErrorResponse> handleInvalidBody(MethodArgumentNotValidException exception, HttpServletRequest request) {
        Map<String, String> fieldErrors = new LinkedHashMap<>();
        exception.getBindingResult().getFieldErrors().forEach(error -> fieldErrors.putIfAbsent(error.getField(), error.getDefaultMessage()));

        return buildResponse(HttpStatus.BAD_REQUEST, "Pateikti duomenys neatitinka reikalavimų.", request, fieldErrors);
    }

    /*
     Apdoroja controllerio metodo parametrų validacijos klaidas,
     pavyzdžiui, netinkamą @PathVariable su @Positive.
     */
    @ExceptionHandler(HandlerMethodValidationException.class)
    public ResponseEntity<ApiErrorResponse> handleInvalidParameters(HandlerMethodValidationException exception, HttpServletRequest request) {
        Map<String, String> fieldErrors = new LinkedHashMap<>();
        exception.getParameterValidationResults().forEach(result -> {
            String parameter = result.getMethodParameter().getParameterName();
            result.getResolvableErrors().forEach(error ->
                    fieldErrors.putIfAbsent(parameter == null ? "parameter" : parameter, error.getDefaultMessage()));
        });

        return buildResponse(HttpStatus.BAD_REQUEST, "Pateikti duomenys neatitinka reikalavimų.", request, fieldErrors);
    }

    //Apdoroja Jakarta validacijos apribojimų pažeidimus ir grąžina HTTP 400 Bad Request.
    @ExceptionHandler(ConstraintViolationException.class)
    public ResponseEntity<ApiErrorResponse> handleConstraintViolation(ConstraintViolationException exception, HttpServletRequest request) {
        Map<String, String> fieldErrors = new LinkedHashMap<>();
        exception.getConstraintViolations().forEach(violation -> {
            String field = "null";
            for (var node : violation.getPropertyPath()) {
                if(node.getName() != null) {
                    field = node.getName();
                }
            }
            fieldErrors.putIfAbsent(field == null ? "parameter" : field, violation.getMessage());
        });

        return buildResponse(HttpStatus.BAD_REQUEST, "Pateikti duomenys neatitinka reikalavimų.", request, fieldErrors);
    }

    // Apdoroja atvejį, kai URL arba query parametro nepavyksta paversti į reikiamą Java tipą.
    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    public ResponseEntity<ApiErrorResponse> handleTypeMismatch(MethodArgumentTypeMismatchException exception, HttpServletRequest request) {
        String message = "Netinkama užklausos parametro „" + exception.getName() + "“ reikšmė.";
        return buildResponse(HttpStatus.BAD_REQUEST, message, request, Map.of());
    }

    /*
     Apdoroja controllerį pasiekusias AI integracijos klaidas.
     Klaida įrašoma į logus, o frontend grąžinamas HTTP service unavailable.
     */
    @ExceptionHandler(AiException.class)
    public ResponseEntity<ApiErrorResponse> handleAiException(AiException exception, HttpServletRequest request) {

        return buildResponse(HttpStatus.SERVICE_UNAVAILABLE, exception.getMessage(), request, Map.of());
    }

    //Išsaugo ResponseStatusException nurodytą HTTP statusą ir klaidos pranešimą.
    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<ApiErrorResponse> handleResponseStatusException(ResponseStatusException exception, HttpServletRequest request) {
        HttpStatus status = HttpStatus.valueOf(exception.getStatusCode().value());

        // getReason() grąžina kuriant exception nurodytą pranešimą.
        String message = exception.getReason();

        if(message == null || message.isBlank()) {
            // Jei pranešimo nėra, pateikiamas bendras pranešimas lietuviškai.
            message = "Užklausa nepavyko. Bandykite dar kartą.";
        }

        return buildResponse(status, message, request, Map.of());
    }

    // Sukuria bendros struktūros klaidos atsakymą su nurodytu HTTP statusu.
    private ResponseEntity<ApiErrorResponse> buildResponse(HttpStatus status, String message, HttpServletRequest request, Map<String, String> fieldErrors) {
        ApiErrorResponse body = new ApiErrorResponse(
                Instant.now(),
                status.value(),
                status.getReasonPhrase(),
                message,
                request.getRequestURI(),
                fieldErrors
        );

        return ResponseEntity.status(status).body(body);
    }
}
