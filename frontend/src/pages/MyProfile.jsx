
import { useEffect, useState } from "react";
import { Contact, Save } from "lucide-react";
import {
  getProfiles,
  updateProfile
} from "../services/profileService";

function MyProfile() {
  const [profile, setProfile] = useState(null);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: ""
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  async function loadProfile() {
    setLoading(true);
    setMessage("");
    setError(false);

    try {
      const data = await getProfiles();
      const email = localStorage.getItem("userEmail");

      const ownProfile = Array.isArray(data)
        ? data.find(
            (item) =>
              item.userEmail === email ||
              item.email === email
          )
        : data;

      if (!ownProfile) {
        setProfile(null);
        return;
      }

      setProfile(ownProfile);

      setForm({
        firstName: ownProfile.firstName || "",
        lastName: ownProfile.lastName || "",
        phone: ownProfile.phone || ""
      });

    } catch (err) {
      setError(true);
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProfile();
  }, []);

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!profile) return;

    setSaving(true);
    setMessage("");

    try {
      await updateProfile(profile.id, form);

      setError(false);
      setMessage("Votre profil a été modifié avec succès.");

      await loadProfile();

    } catch (err) {
      setError(true);
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="page">
        <p>Chargement du profil...</p>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">ESPACE PERSONNEL</span>
          <h1>Mon profil</h1>
          <p className="muted">
            Consultez et modifiez vos informations personnelles.
          </p>
        </div>
      </div>

      {message && (
        <p className={error ? "error-message" : "success-message"}>
          {message}
        </p>
      )}

      {!profile ? (
        <section className="content-card">
          <h2>Aucun profil disponible</h2>
          <p className="muted">
            Aucun profil n'est associé à votre compte.
            Contactez l'administrateur.
          </p>
        </section>
      ) : (
        <section className="content-card profile-card">
          <div className="profile-intro">
            <div className="profile-avatar">
              <Contact size={30} />
            </div>

            <div>
              <h2>{form.firstName} {form.lastName}</h2>
              <p className="muted">Informations personnelles</p>
            </div>
          </div>

          <form className="data-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div>
                <label>Prénom</label>
                <input
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label>Nom</label>
                <input
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label>Téléphone</label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label>Adresse email du compte</label>
                <input
                  value={localStorage.getItem("userEmail") || ""}
                  disabled
                />
              </div>
            </div>

            <div className="actions">
              <button className="primary-button" disabled={saving}>
                <Save size={17} />
                {saving
                  ? "Enregistrement..."
                  : "Enregistrer les modifications"}
              </button>
            </div>
          </form>
        </section>
      )}
    </main>
  );
}

export default MyProfile;