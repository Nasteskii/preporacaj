import { useEffect, useState } from "react";
import { Recommendation } from "../../types/Recommendation";
import { fetchRecommendationsByCategoryId } from "../../services/recommendations.service";
import { RecommendationCategoryProps } from "../../types/RecommendationCategoryProps";
import { useParams } from "react-router-dom";
import { RecommendationCategory } from "../../types/RecommendationCategory";
import ListItemComponent from "../listItemComponent/ListItemComponent";

function RecommendationCategoryComponent({
  recommendationCategories,
}: RecommendationCategoryProps) {
  const { recommendationCategoryId } = useParams();
  const [selectedRecommendationCategory, setSelectedRecommendationCategory] =
    useState<RecommendationCategory | undefined>();
  const [recommendations, setRecommendations] = useState<
    Recommendation[] | null
  >(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalElements, setTotalElements] = useState(0);

  const fetchData = async () => {
    if (!recommendationCategoryId) return;

    setRecommendations([]);

    fetchRecommendationsByCategoryId(
      recommendationCategoryId,
      page,
      rowsPerPage,
    )
      .then((res) => {
        setRecommendations(res?.data.content ?? []);
        setTotalElements(res?.data.totalElements);
      })
      .catch(() => {
        setRecommendations([]);
      });

    if (recommendationCategories.length > 0) {
      const selectedRecommendationCategory = recommendationCategories.find(
        (rc) => String(rc.id) === recommendationCategoryId,
      );
      setSelectedRecommendationCategory(selectedRecommendationCategory);
    }
  };

  useEffect(() => {
    fetchData();
  }, [recommendationCategoryId, recommendationCategories, page, rowsPerPage]);

  return (
    <div className="scrollable-container bg-light-purple w-full pt-8 pb-20 overflow-auto">
      <div className="text-center text-3xl mb-8 text-purple">
        {selectedRecommendationCategory?.name}
      </div>
      <ListItemComponent
        recommendationCategoryId={recommendationCategoryId}
        recommendations={recommendations}
        fetchData={fetchData}
        page={page}
        rowsPerPage={rowsPerPage}
        totalElements={totalElements}
        setPage={setPage}
        setRowsPerPage={setRowsPerPage}
      />
    </div>
  );
}

export default RecommendationCategoryComponent;
