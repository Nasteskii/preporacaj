package com.preporacaj.preporacaj_backend.controller;

import com.preporacaj.preporacaj_backend.model.RecommendationCategory;
import com.preporacaj.preporacaj_backend.model.dto.CreateRecommendationCategoryDto;
import com.preporacaj.preporacaj_backend.model.dto.RecommendationCategoryDto;
import com.preporacaj.preporacaj_backend.service.RecommendationCategoryHelperService;
import com.preporacaj.preporacaj_backend.service.RecommendationCategoryService;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.NoSuchElementException;

@RestController
@PreAuthorize("hasRole('SUPERUSER')")
@RequestMapping("/api/recommendationCategories")
@AllArgsConstructor
public class RecommendationCategoryController {
    private final RecommendationCategoryService recommendationCategoryService;
    private final RecommendationCategoryHelperService recommendationCategoryHelperService;

    @PreAuthorize("permitAll()")
    @GetMapping("/public")
    public ResponseEntity<List<RecommendationCategory>> getAll(Pageable pageable) {
        try {
            return new ResponseEntity<>(recommendationCategoryService.getAll(pageable).getContent(),
                    HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        }
    }

    @PreAuthorize("permitAll()")
    @GetMapping("/public/tree")
    public List<RecommendationCategoryDto> getTree() {
        return recommendationCategoryService.getCategoryTree();
    }

    @GetMapping("/{recommendationCategoryId}")
    public ResponseEntity<RecommendationCategory> getById(
            @PathVariable String recommendationCategoryId) {
        try {
            return new ResponseEntity<>(recommendationCategoryService.getByRecommendationCategoryId(recommendationCategoryId),
                    HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        }
    }

    @PreAuthorize("permitAll()")
    @GetMapping("/public/recommendation/{recommendationId}")
    public ResponseEntity<RecommendationCategory> getByRecommendationId(
            @PathVariable String recommendationId) {
        try {
            return new ResponseEntity<>(recommendationCategoryHelperService.getRecommendationCategoryByRecommendationId(recommendationId),
                    HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        }
    }

    @PostMapping("/add")
    public ResponseEntity<RecommendationCategory> add(
            @RequestBody CreateRecommendationCategoryDto recommendationCategoryDto) {
        try {
            return new ResponseEntity<>(recommendationCategoryService.addRecommendationCategory(
                    recommendationCategoryDto),
                    HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        }
    }

    @PostMapping("/edit/{recommendationCategoryId}")
    public ResponseEntity<RecommendationCategory> edit(
            @PathVariable String recommendationCategoryId,
            @RequestBody RecommendationCategoryDto recommendationCategoryDto) {
        try {
            return new ResponseEntity<>(recommendationCategoryService.editRecommendationCategory(
                    recommendationCategoryId,
                    recommendationCategoryDto),
                    HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        }
    }

    @DeleteMapping("/delete/{recommendationCategoryId}")
    public ResponseEntity<RecommendationCategory> delete(
            @PathVariable String recommendationCategoryId) {
        try {
            return new ResponseEntity<>(recommendationCategoryService.removeRecommendationCategory(
                    recommendationCategoryId),
                    HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        }
    }

    @PostMapping("/{parentId}/addChild")
    public RecommendationCategoryDto addChild(
            @PathVariable String parentId,
            @RequestBody CreateRecommendationCategoryDto recommendationCategoryDto) {

        return recommendationCategoryService.addChild(parentId, recommendationCategoryDto);
    }
}
