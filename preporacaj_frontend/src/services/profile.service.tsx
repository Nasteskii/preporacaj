import apiRequestService from "./apiRequest.service";
import { Profile } from "../types/Profile";

const getAuthConfig = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("jwtToken")}`,
  },
});

export const fetchAllProfiles = async (): Promise<Profile[]> => {
  try {
    const response = await apiRequestService.get(
      "/api/profiles",
      getAuthConfig(),
    );

    return response.data;
  } catch (error) {
    console.error("Error fetching profiles:", error);
    throw error;
  }
};

export const fetchCurrentProfile = async (): Promise<Profile | null> => {
  try {
    const response = await apiRequestService.get(
      "/api/profiles/me",
      getAuthConfig(),
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
};

export const fetchProfileById = async (profileId: string): Promise<Profile> => {
  try {
    const response = await apiRequestService.get(
      `/api/profiles/id/${profileId}`,
      getAuthConfig(),
    );

    return response.data;
  } catch (error) {
    console.error("Error fetching profile:", error);
    throw error;
  }
};

export const editProfile = async (
  profileId: string,
  editProfileDTO: any,
): Promise<Profile> => {
  try {
    const response = await apiRequestService.post(
      `/api/profiles/edit/${profileId}`,
      editProfileDTO,
      getAuthConfig(),
    );

    return response.data;
  } catch (error) {
    console.error("Error editing profile:", error);
    throw error;
  }
};

export const deleteProfile = async (profileId?: string): Promise<void> => {
  try {
    await apiRequestService.delete(
      `/api/profiles/delete/${profileId}`,
      getAuthConfig(),
    );
  } catch (error) {
    console.error("Error deleting profile:", error);
    throw error;
  }
};
