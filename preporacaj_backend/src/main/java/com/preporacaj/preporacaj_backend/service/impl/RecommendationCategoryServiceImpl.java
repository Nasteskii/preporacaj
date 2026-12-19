package com.preporacaj.preporacaj_backend.service.impl;

import com.preporacaj.preporacaj_backend.model.RecommendationCategory;
import com.preporacaj.preporacaj_backend.model.dto.CreateRecommendationCategoryDto;
import com.preporacaj.preporacaj_backend.model.dto.RecommendationCategoryDto;
import com.preporacaj.preporacaj_backend.model.mappers.RecommendationCategoryMapper;
import com.preporacaj.preporacaj_backend.repository.RecommendationCategoryRepository;
import com.preporacaj.preporacaj_backend.service.RecommendationCategoryService;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.NoSuchElementException;

@Service
@AllArgsConstructor
public class RecommendationCategoryServiceImpl implements RecommendationCategoryService {
    private final RecommendationCategoryRepository recommendationCategoryRepository;
    private final RecommendationCategoryMapper recommendationCategoryMapper;

    @Override
    public List<RecommendationCategory> getAll() {
        return recommendationCategoryRepository.findAll();
    }

    public List<RecommendationCategoryDto> getCategoryTree() {
        List<RecommendationCategory> roots = recommendationCategoryRepository.findRootCategories();

        return roots.stream()
                .map(recommendationCategoryMapper::toDto)
                .sorted(Comparator.comparing(RecommendationCategoryDto::name))
                .toList();
    }

    @Override
    public RecommendationCategory getByRecommendationCategoryId(
            String recommendationCategoryId) {

        return recommendationCategoryRepository
                .findById(recommendationCategoryId)
                .orElseThrow(NoSuchElementException::new);
    }

    @Override
    public RecommendationCategory addRecommendationCategory(
            CreateRecommendationCategoryDto recommendationCategoryDto) {

        RecommendationCategory newRecommendationCategory = new RecommendationCategory();
        newRecommendationCategory.setName(recommendationCategoryDto.name());
        newRecommendationCategory.setIcon(recommendationCategoryDto.icon());

        return recommendationCategoryRepository.save(newRecommendationCategory);
    }

    @Override
    public RecommendationCategory editRecommendationCategory(
            String recommendationCategoryId,
            RecommendationCategoryDto recommendationCategoryDto) {

        RecommendationCategory oldRecommendationCategory = recommendationCategoryRepository
                .findById(recommendationCategoryId)
                .orElseThrow(NoSuchElementException::new);

        oldRecommendationCategory.setName(recommendationCategoryDto.name());
        oldRecommendationCategory.setIcon(recommendationCategoryDto.icon());

        return recommendationCategoryRepository.save(oldRecommendationCategory);
    }

    @Override
    public RecommendationCategory removeRecommendationCategory(
            String recommendationCategoryId) {

        RecommendationCategory recommendationCategory = recommendationCategoryRepository
                .findById(recommendationCategoryId)
                .orElseThrow(NoSuchElementException::new);

        recommendationCategoryRepository.delete(recommendationCategory);

        return recommendationCategory;
    }

    @Override
    public RecommendationCategoryDto addChild(
            String parentId,
            CreateRecommendationCategoryDto recommendationCategoryDto) {

        RecommendationCategory parent = recommendationCategoryRepository.findById(parentId).
                orElseThrow(NoSuchElementException::new);

        RecommendationCategory childCategory = recommendationCategoryMapper
                .fromCreateDto(recommendationCategoryDto);
        childCategory.setParentCategory(parent);
        parent.getSubCategories().add(childCategory);

        return recommendationCategoryMapper.toDto(recommendationCategoryRepository.save(parent));

    }
}
