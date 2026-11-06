export interface RecommendationCategory {
  id: string;
  name: string;
  parentId: RecommendationCategory;
  subCategories: RecommendationCategory[];
}
