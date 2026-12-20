package lt.vbe.istorija.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/*
WebConfig - globali CORS (Cross-Origin Resource Sharing) konfigūracija.
Kol kas nesu pridėjęs security, todėl turiu paprastą cors konfigūraciją,
nes be jos naršyklė pagal nutylėjimą gali blokuoti užklausas.
CORS (Cross-Origin Resource Sharing) HTTP-header based nustatymai, kur nustatome
ALLOWED: HTTP methods, HTTP Headers, HTTP origins prie paths ("/api/**")
 */
@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowedOrigins("http://localhost:5173", "http://192.168.1.111:5173");
    }
}
