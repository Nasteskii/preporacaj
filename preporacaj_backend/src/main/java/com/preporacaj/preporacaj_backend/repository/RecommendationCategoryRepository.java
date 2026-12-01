package com.preporacaj.preporacaj_backend.repository;

import com.preporacaj.preporacaj_backend.model.RecommendationCategory;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;


@Repository
public interface RecommendationCategoryRepository extends JpaRepository<RecommendationCategory, String> {
    @EntityGraph(attributePaths = "subCategories")
    @Query("SELECT c FROM RecommendationCategory c WHERE c.parentCategory IS NULL")
    List<RecommendationCategory> findRootCategories();
}
