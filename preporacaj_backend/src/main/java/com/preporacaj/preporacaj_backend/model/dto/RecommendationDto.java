package com.preporacaj.preporacaj_backend.model.dto;

import lombok.Data;

@Data
public class RecommendationDto {
    private String title;

    private String content;

    private String recommendationCategoryId;

    private String profileId;
}
