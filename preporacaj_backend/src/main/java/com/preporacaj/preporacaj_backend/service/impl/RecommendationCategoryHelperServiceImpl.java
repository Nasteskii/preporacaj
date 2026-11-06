package com.preporacaj.preporacaj_backend.service.impl;

import com.preporacaj.preporacaj_backend.model.RecommendationCategory;
import com.preporacaj.preporacaj_backend.service.RecommendationCategoryHelperService;
import com.preporacaj.preporacaj_backend.service.RecommendationService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class RecommendationCategoryHelperServiceImpl implements RecommendationCategoryHelperService {
    private final RecommendationService recommendationService;

    @Override
    public RecommendationCategory getRecommendationCategoryByRecommendationId(
            String recommendationId) {

        return recommendationService
                .getRecommendationById(recommendationId).getRecommendationCategory();
    }
}
