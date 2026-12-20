package lt.vbe.istorija.exception;

/*
Custom RuntimeException, apibendrinanti AI integracijos klaidas.
čia kai nepavyksta susisiekti su openAI, perskaityti ar patikrinti AI atsakymo, apdoroti užduoties nuotraukos ir t.t (viskas pačiame GlogalExceptionHandler)
 */
public class AiException extends RuntimeException {
    public AiException(String message) {
        super(message);
    }

    public AiException(String message, Throwable cause) {
        super(message, cause);
    }
}
