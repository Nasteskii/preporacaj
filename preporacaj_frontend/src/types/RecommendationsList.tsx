import { Recommendation } from "./Recommendation";

export interface RecommendationsList {
  recommendationCategoryId?: string;
  recommendations: Recommendation[] | null;
  fetchData?: any;
}
