export interface RecommendationCategory {
  id: string;
  name: string;
  icon: string;
  parentId: RecommendationCategory;
  subCategories: RecommendationCategory[];
}
