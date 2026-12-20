package lt.vbe.istorija.dto;

import lt.vbe.istorija.entity.TaskImageType;

/*
TaskImageResponse – vienas užduoties paveikslėlis.
 */

public record TaskImageResponse(
        Long id,
        String imagePath,
        TaskImageType imageType,
        String altText,
        String caption,
        Integer displayOrder,
        Long sourceId
) {
}
