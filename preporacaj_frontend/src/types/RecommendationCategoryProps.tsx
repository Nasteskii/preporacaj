import { RecommendationCategory } from "./RecommendationCategory";

export interface RecommendationCategoryProps {
  recommendationCategories: RecommendationCategory[];
  fetchSideMenuData: () => Promise<void>;
}
