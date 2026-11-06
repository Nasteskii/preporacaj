package com.preporacaj.preporacaj_backend.model.dto;

import java.util.List;

public record RecommendationCategoryDto(
        String id,
        String name,
        List<RecommendationCategoryDto> subCategories) {
}
