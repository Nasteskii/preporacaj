import apiRequestService from "./apiRequest.service";

export const fetchRecommendationCategoriesTree = async () => {
  try {
    return await apiRequestService.get(
      "/api/recommendationCategories/public/tree",
    );
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};

export const fetchAllRecommendationCategories = async () => {
  try {
    return await apiRequestService.get("/api/recommendationCategories/public");
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};

export const fetchRecommendationCategoryById = async (
  recommendationCategoryId: string,
) => {
  try {
    return await apiRequestService.get(
      `/api/recommendationCategories/${recommendationCategoryId}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("jwtToken")}`,
        },
      },
    );
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};

export const fetchRecommendationCategoryByRecommendationId = async (
  recommendationId: string,
) => {
  try {
    return await apiRequestService.get(
      `/api/recommendationCategories/public/recommendation/${recommendationId}`,
    );
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};

export const addRecommendationCategory = async (
  recommendationCategoryDTO: any,
) => {
  try {
    await apiRequestService.post(
      "/api/recommendationCategories/add",
      recommendationCategoryDTO,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("jwtToken")}`,
        },
      },
    );
  } catch (error) {
    console.error("Error adding recommendation category:", error);
  }
};

export const addRecommendationCategoryChild = async (
  parentId: string,
  recommendationCategoryDTO: any,
) => {
  try {
    await apiRequestService.post(
      `/api/recommendationCategories/${parentId}/addChild`,
      recommendationCategoryDTO,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("jwtToken")}`,
        },
      },
    );
  } catch (error) {
    console.error("Error adding recommendation category:", error);
  }
};

export const editRecommendationCategory = async (
  recommendationCategoryId: string,
  recommendationCategoryDTO: any,
) => {
  try {
    await apiRequestService.post(
      `/api/recommendationCategories/edit/${recommendationCategoryId}`,
      recommendationCategoryDTO,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("jwtToken")}`,
        },
      },
    );
  } catch (error) {
    console.error("Error editing recommendation category:", error);
  }
};

export const deleteRecommendationCategory = async (
  recommendationCategoryId: string,
) => {
  try {
    await apiRequestService.delete(
      `/api/recommendationCategories/delete/${recommendationCategoryId}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("jwtToken")}`,
        },
      },
    );
  } catch (error) {
    console.error("Error deleting recommendation category:", error);
  }
};
