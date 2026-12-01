import { Input } from "@mui/material";
import { useLocation } from "react-router-dom";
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
} from "../../services/recommendationCategories.service";

const ModalComponent = ({
  modalText,
  modalInputs,
  cancel,
  confirm,
  action,
  recommendationCategoryId,
  recommendationId,
  commentId,
}: {
  modalText: string;
  modalInputs?: string[] | null;
  cancel: any;
  confirm?: any;
  action?: string;
  recommendationCategoryId?: string;
  recommendationId?: string;
  commentId?: string;
}) => {
  const location = useLocation();
  const path = location.pathname;
  const { profile } = useAuth();

  const handleSubmit = async (event: any) => {
    event.preventDefault();
    const recommendationCategoryDTO = {
      name: event.target.title?.value,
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
    } else if (action === "deleteRecommendationCategory") {
      await deleteRecommendationCategory(recommendationCategoryId!);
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
    }
    cancel();
  };

  return (
    <>
      <div className="bg-white fixed inset-0 w-full h-full z-10 bg-black/30 backdrop-blur-sm"></div>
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
                {action !== "addRecommendationCategory" &&
                  action !== "addRecommendationSubCategory" && (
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
