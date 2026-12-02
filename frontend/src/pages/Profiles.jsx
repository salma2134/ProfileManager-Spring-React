import { useEffect, useState } from "react";
import {
  getProfiles,
  createProfile,
  updateProfile,
  deleteProfile
} from "../services/profileService";
import { getUsers } from "../services/userService";

const emptyForm = {
  firstName: "",
  lastName: "",
  phone: "",
  userId: ""
};

function Profiles() {
  const [profiles, setProfiles] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  async function loadData() {
    setLoading(true);
    try {
      const [profileData, userData] = await Promise.all([
        getProfiles(),
        getUsers()
      ]);
      setProfiles(Array.isArray(profileData) ? profileData : []);
      setUsers(userData);
    } catch (err) {
      setError(true);
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function startEdit(profile) {
    setEditingId(profile.id);
    setForm({
      firstName: profile.firstName || "",
      lastName: profile.lastName || "",
      phone: profile.phone || "",
      userId: String(profile.userId || "")
    });
    setMessage("");
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    try {
      if (editingId) {
        await updateProfile(editingId, form);
        setMessage("Profil modifié avec succès.");
      } else {
        await createProfile(form);
        setMessage("Profil ajouté avec succès.");
      }

      setError(false);
      resetForm();
      await loadData();
    } catch (err) {
      setError(true);
      setMessage(err.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Voulez-vous vraiment supprimer ce profil ?")) return;

    try {
      await deleteProfile(id);
      setError(false);
      setMessage("Profil supprimé.");
      await loadData();
    } catch (err) {
      setError(true);
      setMessage(err.message);
    }
  }

  return (
    <main className="page">
      <div className="page-heading">
        <div>
          <h1>Gestion des profils</h1>
          <p className="muted">Ajouter, modifier et supprimer les profils.</p>
        </div>
      </div>

      {message && (
        <p className={error ? "error-message" : "success-message"}>{message}</p>
      )}

      <section className="content-card">
        <h2>{editingId ? "Modifier un profil" : "Ajouter un profil"}</h2>

        <form className="data-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div>
              <label>Prénom</label>
              <input name="firstName" value={form.firstName} onChange={handleChange} required />
            </div>
            <div>
              <label>Nom</label>
              <input name="lastName" value={form.lastName} onChange={handleChange} required />
            </div>
            <div>
              <label>Téléphone</label>
              <input name="phone" value={form.phone} onChange={handleChange} />
            </div>
            <div>
              <label>Utilisateur associé</label>
              <select name="userId" value={form.userId} onChange={handleChange} required>
                <option value="">Sélectionner un utilisateur</option>
                {users.map(user => (
                  <option key={user.id} value={user.id}>
                    {user.email}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="actions">
            <button className="primary-button">
              {editingId ? "Enregistrer les modifications" : "Ajouter le profil"}
            </button>
            {editingId && (
              <button type="button" className="secondary-button" onClick={resetForm}>
                Annuler
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="content-card">
        <h2>Liste des profils</h2>

        {loading ? <p>Chargement...</p> : profiles.length === 0 ? (
          <p className="muted">Aucun profil trouvé.</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Prénom</th>
                  <th>Nom</th>
                  <th>Téléphone</th>
                  <th>Utilisateur ID</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {profiles.map(profile => (
                  <tr key={profile.id}>
                    <td>{profile.id}</td>
                    <td>{profile.firstName}</td>
                    <td>{profile.lastName}</td>
                    <td>{profile.phone || "—"}</td>
                    <td>{profile.userId || "—"}</td>
                    <td className="table-actions">
                      <button className="small-button" onClick={() => startEdit(profile)}>
                        Modifier
                      </button>
                      <button className="small-button danger" onClick={() => handleDelete(profile.id)}>
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default Profiles;