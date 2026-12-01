package com.preporacaj.preporacaj_backend.service;

import com.preporacaj.preporacaj_backend.model.RecommendationCategory;
import com.preporacaj.preporacaj_backend.model.dto.CreateRecommendationCategoryDto;
import com.preporacaj.preporacaj_backend.model.dto.RecommendationCategoryDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface RecommendationCategoryService {
    Page<RecommendationCategory> getAll(Pageable pageable);

    List<RecommendationCategoryDto> getCategoryTree();

    RecommendationCategory getByRecommendationCategoryId(String recommendationCategoryId);

    RecommendationCategory addRecommendationCategory(CreateRecommendationCategoryDto recommendationCategoryDto);

    RecommendationCategory editRecommendationCategory(String recommendationCategoryId, RecommendationCategoryDto recommendationCategoryDto);

    RecommendationCategory removeRecommendationCategory(String recommendationCategoryId);

    RecommendationCategoryDto addChild(String parentId, CreateRecommendationCategoryDto child);
}
