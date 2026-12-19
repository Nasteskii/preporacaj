import { Input } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import {
  addRecommendation,
  changeStatus,
  deleteRecommendation,
  editRecommendation,
} from "../../services/recommendations.service";
import { deleteComment, editComment } from "../../services/comments.service";
import { useAuth } from "../../context/AuthContext";
import {
  addRecommendationCategory,
  addRecommendationCategoryChild,
  deleteRecommendationCategory,
  editRecommendationCategory,
  fetchRecommendationCategoryById,
} from "../../services/recommendationCategories.service";
import RecommendationCategoryIconPicker from "../recommendationCategoryIconPickerComponent/RecommendationCategoryIconPicker";
import { defaultCategoryIcon } from "../../types/categoryIcons";
import { useEffect, useState } from "react";
import { deleteProfile } from "../../services/profile.service";

const ModalComponent = ({
  modalText,
  modalInputs,
  cancel,
  confirm,
  fetchSideMenuData,
  action,
  recommendationCategoryId,
  recommendationId,
  commentId,
  profileId,
}: {
  modalText: string;
  modalInputs?: string[] | null;
  cancel: any;
  confirm?: any;
  action?: string;
  fetchSideMenuData?: () => Promise<void>;
  recommendationCategoryId?: string;
  recommendationId?: string;
  commentId?: string;
  profileId?: string;
}) => {
  const [selectedIcon, setSelectedIcon] = useState(defaultCategoryIcon);

  const location = useLocation();
  const path = location.pathname;
  const { profile } = useAuth();

  const navigate = useNavigate();

  const handleSubmit = async (event: any) => {
    event.preventDefault();

    const recommendationCategoryDTO = {
      name: event.target.title?.value,
      icon: selectedIcon,
    };

    const recommendationDTO = {
      title: event.target.title?.value,
      content: event.target.content?.value,
      recommendationCategoryId: recommendationCategoryId,
      profileId: profile?.id,
    };

    const commentDTO = {
      profileId: profile?.id,
      content: event.target.content?.value,
    };

    if (action === "addRecommendationCategory") {
      await addRecommendationCategory(recommendationCategoryDTO);
    } else if (action === "addRecommendationSubCategory") {
      await addRecommendationCategoryChild(
        recommendationCategoryId!,
        recommendationCategoryDTO,
      );
    } else if (action === "editRecommendationCategory") {
      await editRecommendationCategory(
        recommendationCategoryId!,
        recommendationCategoryDTO,
      );
      await fetchSideMenuData?.();
      cancel();
    } else if (action === "deleteRecommendationCategory") {
      await deleteRecommendationCategory(recommendationCategoryId!);
      navigate("/my-recommendations");
      await fetchSideMenuData?.();
    } else if (action === "addRecommendation") {
      await addRecommendation(recommendationDTO);
    } else if (action === "editRecommendation") {
      await editRecommendation(recommendationId!, recommendationDTO);
    } else if (action === "deleteRecommendation") {
      await deleteRecommendation(recommendationId!);
      window.location.href = path.substring(0, path.lastIndexOf("/"));
    } else if (action === "activateRecommendation") {
      await changeStatus(recommendationId!, "ACTIVE");
    } else if (action === "deactivateRecommendation") {
      await changeStatus(recommendationId!, "INACTIVE");
    } else if (action === "editComment") {
      await editComment(
        path.substring(path.lastIndexOf("/") + 1),
        commentDTO,
        commentId,
      );
    } else if (action === "deleteComment") {
      await deleteComment(commentId);
    } else if (action === "deleteUser") {
      await deleteProfile(profileId);
    }
    cancel();
  };

  useEffect(() => {
    if (
      action === "addRecommendationCategory" ||
      action === "addRecommendationSubCategory"
    ) {
      setSelectedIcon(defaultCategoryIcon);
    } else if (action === "editRecommendationCategory") {
      if (recommendationCategoryId)
        fetchRecommendationCategoryById(recommendationCategoryId).then(
          (response) =>
            setSelectedIcon(response?.data?.icon ?? defaultCategoryIcon),
        );
    }
  }, [action]);

  return (
    <>
      <div className="fixed inset-0 w-full h-full z-10 bg-black/30 backdrop-blur-sm"></div>
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-fit h-fit bg-dialog text-text-primary rounded-lg flex justify-center items-center shadow-2xl border border-border">
        <div className="bg-transparent px-10 py-5 rounded-lg w-fit">
          <div className="modal-content text-center text-text-primary">
            <h1 className="text-xl mb-4">{modalText}</h1>
          </div>
          <div>
            {modalInputs ? (
              <form onSubmit={handleSubmit}>
                {(action === "addRecommendationCategory" ||
                  action === "addRecommendationSubCategory" ||
                  action === "editRecommendationCategory" ||
                  action === "addRecommendation" ||
                  action === "editRecommendation") && (
                  <>
                    <Input
                      name="title"
                      placeholder="Име"
                      defaultValue={modalInputs[0]}
                      autoFocus
                      required
                      disableUnderline
                      fullWidth
                      color="secondary"
                      sx={{
                        padding: "5px",
                        border: "1px solid #E5DFEB",
                        borderRadius: "8px",
                        "&:hover:not(.Mui-disabled)": {
                          border: "1px solid #6D3BA5",
                        },
                      }}
                    />
                  </>
                )}
                {(action === "addRecommendationCategory" ||
                  action === "addRecommendationSubCategory" ||
                  action === "editRecommendationCategory") && (
                  <RecommendationCategoryIconPicker
                    value={selectedIcon}
                    onChange={setSelectedIcon}
                  />
                )}
                {action !== "addRecommendationCategory" &&
                  action !== "addRecommendationSubCategory" &&
                  action !== "editRecommendationCategory" && (
                    <Input
                      name="content"
                      placeholder="Содржина"
                      defaultValue={modalInputs[1]}
                      autoFocus={
                        action !== "addRecommendation" &&
                        action !== "editRecommendation"
                      }
                      required
                      disableUnderline
                      fullWidth
                      color="secondary"
                      multiline
                      rows={3}
                      sx={{
                        padding: "5px",
                        "margin-top": "20px",
                        border: "1px solid #E5DFEB",
                        "&:hover:not(.Mui-disabled)": {
                          border: "1px solid #6D3BA5",
                        },
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    />
                  )}
                <div className="mt-5 justify-center flex flex-row-reverse gap-4">
                  {action === "editRecommendationCategory" ||
                  action === "editRecommendation" ||
                  action === "editComment" ? (
                    <>
                      <button
                        type="submit"
                        className="bg-button-primary hover:bg-button-primary-hover text-button-primary-text"
                      >
                        Потврди
                      </button>
                      <button
                        className="bg-button-cancel hover:bg-button-cancel-hover text-button-cancel-text"
                        onClick={cancel}
                      >
                        Откажи
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="submit"
                        className="bg-button-primary hover:bg-button-primary-hover text-button-primary-text"
                      >
                        Додади
                      </button>
                      <button
                        className="bg-button-cancel hover:bg-button-cancel-hover text-button-cancel-text"
                        onClick={cancel}
                      >
                        Откажи
                      </button>
                    </>
                  )}
                </div>
              </form>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="mt-5 justify-center flex gap-4">
                  <button
                    className="bg-button-cancel hover:bg-button-cancel-hover text-button-cancel-text"
                    onClick={cancel}
                  >
                    Откажи
                  </button>
                  <button
                    onClick={confirm}
                    type="submit"
                    className="bg-button-primary hover:bg-button-primary-hover text-button-primary-text"
                    autoFocus
                  >
                    Потврди
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ModalComponent;
