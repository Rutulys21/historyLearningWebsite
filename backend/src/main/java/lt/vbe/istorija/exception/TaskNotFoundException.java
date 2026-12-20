package lt.vbe.istorija.exception;

/*
Custom RunTimeException išmetama, kai pagal pateiktą id nėra randamas duombazėje esanti užduotis (task)
 */
public class TaskNotFoundException extends RuntimeException {
    public TaskNotFoundException(Long id) {
        super("Užduotis su ID " + id + " nerasta");
    }
}
