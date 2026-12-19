import { Recommendation } from "./Recommendation";

export interface RecommendationsList {
  recommendationCategoryId?: string;
  recommendations: Recommendation[] | null;
  fetchData?: any;
  page: number;
  rowsPerPage: number;
  totalElements: number;
  setPage: (page: number) => void;
  setRowsPerPage: (size: number) => void;
}
