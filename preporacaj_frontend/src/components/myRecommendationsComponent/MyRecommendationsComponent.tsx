import { useEffect, useState } from "react";
import { Recommendation } from "../../types/Recommendation";
import { fetchRecommendationsByProfileId } from "../../services/recommendations.service";
import { useAuth } from "../../context/AuthContext";
import ListItemComponent from "../listItemComponent/ListItemComponent";

function MyRecommendationsComponent() {
  const { profile } = useAuth();
  const [recommendations, setRecommendations] = useState<
    Recommendation[] | null
  >(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalElements, setTotalElements] = useState(0);

  const fetchData = async () => {
    if (!profile) return;

    const response = await fetchRecommendationsByProfileId(
      profile?.id,
      page,
      rowsPerPage,
    );

    const data = response?.data;

    setRecommendations(data.content);
    setTotalElements(data.totalElements);
  };

  useEffect(() => {
    fetchData();
  }, [profile, page, rowsPerPage]);

  if (profile) {
    return (
      <div className="scrollable-container bg-light-purple w-full pt-8 pb-20 overflow-auto">
        <div className="text-center text-3xl mb-8 text-purple">
          Мои препораки
        </div>
        <ListItemComponent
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
}

export default MyRecommendationsComponent;
