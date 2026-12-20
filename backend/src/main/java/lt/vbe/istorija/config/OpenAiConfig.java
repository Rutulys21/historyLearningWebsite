package lt.vbe.istorija.config;

import com.openai.client.OpenAIClient;
import com.openai.client.okhttp.OpenAIOkHttpClient;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.Duration;

/*
@Bean pasako Spring sukurti ir saugoti vieną OpenAIClient objektą.
Klientas paruošiamas OPENAI užklausoms, čia pateikiamas raktas, duotas timeout ir pakartotinių bandymų skaičius.
 */
@Configuration
public class OpenAiConfig {

    @Bean
    public OpenAIClient openAiClient(@Value("${openai.api-key}") String apiKey) {
        return OpenAIOkHttpClient.builder().apiKey(apiKey).timeout(Duration.ofSeconds(30)).maxRetries(2).build();
    }
}
