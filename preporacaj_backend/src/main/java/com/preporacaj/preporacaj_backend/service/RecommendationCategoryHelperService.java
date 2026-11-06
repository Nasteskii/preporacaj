package com.preporacaj.preporacaj_backend.service;

import com.preporacaj.preporacaj_backend.model.RecommendationCategory;

public interface RecommendationCategoryHelperService {
    RecommendationCategory getRecommendationCategoryByRecommendationId(String recommendationId);
}
