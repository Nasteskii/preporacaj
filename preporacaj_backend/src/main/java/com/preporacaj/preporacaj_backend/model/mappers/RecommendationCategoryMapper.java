package com.preporacaj.preporacaj_backend.model.mappers;

import com.preporacaj.preporacaj_backend.model.RecommendationCategory;
import com.preporacaj.preporacaj_backend.model.dto.CreateRecommendationCategoryDto;
import com.preporacaj.preporacaj_backend.model.dto.RecommendationCategoryDto;
import org.springframework.stereotype.Component;

@Component
public class RecommendationCategoryMapper {

    public RecommendationCategoryDto toDto(RecommendationCategory entity) {
        if (entity == null) return null;

        return new RecommendationCategoryDto(
                entity.getId(),
                entity.getName(),
                entity.getIcon(),
                entity.getSubCategories()
                        .stream()
                        .map(this::toDto)
                        .toList()
        );
    }

    public RecommendationCategory fromCreateDto(CreateRecommendationCategoryDto dto) {
        RecommendationCategory category = new RecommendationCategory();
        category.setName(dto.name());
        category.setIcon(dto.icon());
        return category;
    }
}