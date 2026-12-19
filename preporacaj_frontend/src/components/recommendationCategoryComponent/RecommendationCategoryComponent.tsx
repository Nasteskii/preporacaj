import { useEffect, useState } from "react";
import { Recommendation } from "../../types/Recommendation";
import { fetchRecommendationsByCategoryId } from "../../services/recommendations.service";
import { RecommendationCategoryProps } from "../../types/RecommendationCategoryProps";
import { useParams } from "react-router-dom";
import { RecommendationCategory } from "../../types/RecommendationCategory";
import ListItemComponent from "../listItemComponent/ListItemComponent";
import ModalComponent from "../modalComponent/ModalComponent";
import { IconButton } from "@mui/material";
import { useAuth } from "../../context/AuthContext";
import { FiEdit, FiTrash2 } from "react-icons/fi";

function RecommendationCategoryComponent({
  recommendationCategories,
  fetchSideMenuData,
}: RecommendationCategoryProps) {
  const { profile } = useAuth();
  const { recommendationCategoryId } = useParams();

  const [selectedRecommendationCategory, setSelectedRecommendationCategory] =
    useState<RecommendationCategory | undefined>();
  const [recommendations, setRecommendations] = useState<
    Recommendation[] | null
  >(null);

  const [showModal, setShowModal] = useState(false);
  const [modalText, setModalText] = useState("Дали сте сигурни?");
  const [modalInputs, setModalInputs] = useState<string[] | null>(null);
  const [formAction, setFormAction] = useState("");

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalElements, setTotalElements] = useState(0);

  const path = location.pathname;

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

  const openEditRecommendationCategoryModal = (
    modalText: string,
    formAction: string,
  ) => {
    setShowModal(true);
    setModalText(modalText);
    setFormAction(formAction);
    const inputs = selectedRecommendationCategory
      ? [selectedRecommendationCategory.name, ""]
      : ["", ""];
    setModalInputs(inputs);
  };

  const openDeleteModal = (modalText: string, formAction: string) => {
    setShowModal(true);
    setModalInputs(null);
    setModalText(modalText);
    setFormAction(formAction);
  };

  const closeModal = () => {
    setShowModal(false);
    fetchData();
  };

  return (
    <div className="scrollable-container bg-light-purple w-full pt-8 pb-20 overflow-auto">
      <div className="grid grid-cols-3 items-center text-3xl mb-8">
        <div></div>
        <h2 className="text-center text-3xl">
          {selectedRecommendationCategory?.name}
        </h2>
        {profile &&
          profile.role === "ROLE_SUPERUSER" &&
          path.substring(1) !== "my-recommendations" && (
            <div className="text-center">
              <IconButton
                aria-label="edit"
                onClick={() =>
                  openEditRecommendationCategoryModal(
                    "Промени категорија",
                    "editRecommendationCategory",
                  )
                }
                size="medium"
                color="secondary"
              >
                <FiEdit />
              </IconButton>
              <IconButton
                aria-label="delete"
                onClick={() =>
                  openDeleteModal(
                    "Избриши категорија?",
                    "deleteRecommendationCategory",
                  )
                }
                size="medium"
                color="error"
              >
                <FiTrash2 />
              </IconButton>
            </div>
          )}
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
      {showModal && (
        <ModalComponent
          modalText={modalText}
          modalInputs={modalInputs}
          action={formAction}
          cancel={closeModal}
          fetchSideMenuData={fetchSideMenuData}
          recommendationCategoryId={recommendationCategoryId}
        />
      )}
    </div>
  );
}

export default RecommendationCategoryComponent;
