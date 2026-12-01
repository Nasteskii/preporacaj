package com.preporacaj.preporacaj_backend.repository;

import com.preporacaj.preporacaj_backend.model.Profile;
import com.preporacaj.preporacaj_backend.model.Recommendation;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Collection;


@Repository
public interface RecommendationRepository extends JpaRepository<Recommendation, String> {
    Page<Recommendation> findAllByRecommendationCategory_IdIn(Collection<String> recommendationCategoryIds, Pageable pageable);
    Page<Recommendation> findAllByProfile(Profile profile, Pageable pageable);
}
