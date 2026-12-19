import { useEffect, useState } from "react";
import { FiTrash2 } from "react-icons/fi";

import {
  fetchAllProfiles,
  fetchCurrentProfile,
} from "../../services/profile.service";

import type { Profile } from "../../types/Profile";
import { IconButton } from "@mui/material";
import ModalComponent from "../modalComponent/ModalComponent";

export default function ProfilesComponent() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [currentProfileId, setCurrentProfileId] = useState("");
  const [profileId, setProfileId] = useState<string | undefined>();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [modalText, setModalText] = useState("Дали сте сигурни?");
  const [modalInputs, setModalInputs] = useState<string[] | null>(null);
  const [formAction, setFormAction] = useState("");

  const fetchData = async () => {
    try {
      const [profilesData, currentProfile] = await Promise.all([
        fetchAllProfiles(),
        fetchCurrentProfile(),
      ]);

      setProfiles(profilesData);
      setCurrentProfileId(currentProfile?.id ?? "");
    } catch {
      setError("Не може да се вчита листата со корисници.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openDeleteModal = (
    modalText: string,
    formAction: string,
    profileId?: string,
  ) => {
    setShowModal(true);
    setModalInputs(null);
    setModalText(modalText);
    setFormAction(formAction);
    setProfileId(profileId);
  };

  const closeModal = () => {
    setShowModal(false);
    fetchData();
  };

  if (loading) return <p>Се вчитува...</p>;

  return (
    <div className="scrollable-container overflow-auto w-full p-6">
      <h1 className="text-center text-3xl font-semibold text-primary mt-8 mb-16">
        Корисници
      </h1>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      <div className="border border-border rounded-lg w-fit m-auto">
        <table className=" text-left">
          <thead className="z-10 bg-table-header text-text-primary">
            <tr>
              <th className="p-4">Емаил</th>
              <th className="p-4">Име</th>
              <th className="p-4">Презиме</th>
              <th className="p-4">Улога</th>
              <th className="p-4 text-center">Акции</th>
            </tr>
          </thead>

          <tbody>
            {profiles.map((profile) => (
              <tr
                key={profile.id}
                className="border-t border-border text-text-primary"
              >
                <td className="p-4">{profile.email}</td>
                <td className="p-4">{profile.name}</td>
                <td className="p-4">{profile.surname}</td>
                <td className="p-4">
                  {profile.role === "ROLE_SUPERUSER"
                    ? "Администратор"
                    : "Корисник"}
                </td>
                <td className="p-4 text-center">
                  <IconButton
                    aria-label="delete"
                    onClick={() =>
                      openDeleteModal(
                        "Избриши корисник?",
                        "deleteUser",
                        profile.id,
                      )
                    }
                    disabled={profile.id === currentProfileId}
                    title="Избриши корисник"
                    className="text-red-500 hover:text-red-700
                      disabled:opacity-30 disabled:cursor-not-allowed"
                    size="small"
                    color="error"
                  >
                    <FiTrash2 />
                  </IconButton>
                </td>
              </tr>
            ))}

            {profiles.length === 0 && (
              <tr>
                <td colSpan={5} className="p-6 text-center text-text-secondary">
                  Нема регистрирани корисници.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {showModal && (
        <ModalComponent
          modalText={modalText}
          modalInputs={modalInputs}
          action={formAction}
          cancel={closeModal}
          profileId={profileId}
        />
      )}
    </div>
  );
}
