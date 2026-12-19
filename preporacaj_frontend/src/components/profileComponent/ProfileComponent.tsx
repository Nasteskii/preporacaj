import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  fetchCurrentProfile,
  editProfile,
} from "../../services/profile.service";
import type { Profile } from "../../types/Profile";

export default function ProfileComponent() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    surname: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await fetchCurrentProfile();

        if (data) {
          setProfile(data);
          setFormData({
            email: data.email,
            name: data.name,
            surname: data.surname,
          });
        }
      } catch {
        setError("Не може да се вчита профилот.");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!profile) return;

    try {
      setError("");

      const updatedProfile = await editProfile(profile.id, formData);

      setProfile({
        ...profile,
        ...updatedProfile,
      });

      setFormData({
        email: updatedProfile.email,
        name: updatedProfile.name,
        surname: updatedProfile.surname,
      });

      setIsEditing(false);
    } catch {
      setError("Настана грешка при зачувување на профилот.");
    }
  };

  const handleCancel = () => {
    if (!profile) return;

    setFormData({
      email: profile.email,
      name: profile.name,
      surname: profile.surname,
    });

    setIsEditing(false);
    setError("");
  };

  if (loading) return <p>Се вчитува...</p>;

  if (!profile) {
    return <p>{error || "Профилот не е пронајден."}</p>;
  }

  const fields = [
    { label: "Емаил", name: "email", type: "email" },
    { label: "Име", name: "name", type: "text" },
    { label: "Презиме", name: "surname", type: "text" },
  ] as const;

  return (
    <div className="scrollable-container overflow-auto w-full p-6">
      <h1 className="text-center text-3xl font-semibold text-primary mt-8 mb-16">
        Мој профил
      </h1>

      <form onSubmit={handleSubmit} className="w-3/5 lg:w-1/2 m-auto">
        <div className="space-y-5">
          {fields.map((field) => (
            <div key={field.name}>
              <label className="block mb-2 text-text-secondary">
                {field.label}
              </label>

              <input
                type={field.type}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                disabled={!isEditing}
                required
                className="w-full rounded-lg border border-input-border
                  bg-input-background text-text-primary p-3
                  disabled:opacity-70"
              />
            </div>
          ))}

          <div>
            <label className="block mb-2 text-text-secondary">Улога</label>

            <input
              value={
                profile.role === "ROLE_SUPERUSER" ? "Администратор" : "Корисник"
              }
              disabled
              className="w-full rounded-lg border border-input-border
                bg-input-background text-text-primary p-3 opacity-70"
            />
          </div>
        </div>

        {error && <p className="text-red-500 mt-4">{error}</p>}

        <div className="flex justify-end gap-3 mt-6">
          {!isEditing ? (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="px-5 py-2 rounded-lg bg-button-primary
                text-button-primary-text hover:bg-button-primary-hover"
            >
              Измени
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={handleCancel}
                className="px-5 py-2 rounded-lg border border-input-border"
              >
                Откажи
              </button>

              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-button-primary
                  text-button-primary-text hover:bg-button-primary-hover"
              >
                Зачувај
              </button>
            </>
          )}
        </div>
      </form>
    </div>
  );
}
