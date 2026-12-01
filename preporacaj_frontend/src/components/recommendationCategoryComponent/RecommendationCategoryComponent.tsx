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

  const fetchData = () => {
    if (!recommendationCategoryId) return;

    setRecommendations([]);

    fetchRecommendationsByCategoryId(recommendationCategoryId)
      .then((res) => {
        setRecommendations(res?.data ?? []);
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
  }, [recommendationCategoryId, recommendationCategories]);

  return (
    <div className="bg-light-purple w-full py-12">
      <div className="text-center text-3xl mb-12 text-purple">
        {selectedRecommendationCategory?.name}
      </div>
      <ListItemComponent
        recommendationCategoryId={recommendationCategoryId}
        recommendations={recommendations}
        fetchData={fetchData}
      />
    </div>
  );
}

export default RecommendationCategoryComponent;
