import { useEffect, useState } from "react";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser
} from "../services/userService";

const emptyForm = {
  email: "",
  password: "",
  firstName: "",
  lastName: "",
  phone: ""
};

function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  async function loadUsers() {
    setLoading(true);
    try {
      setUsers(await getUsers());
    } catch (err) {
      setError(true);
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleCreate(event) {
    event.preventDefault();
    setMessage("");

    try {
      await createUser(form);
      setError(false);
      setMessage("Utilisateur créé avec succès.");
      setForm(emptyForm);
      await loadUsers();
    } catch (err) {
      setError(true);
      setMessage(err.message);
    }
  }

  async function handleStatus(user) {
    try {
      await updateUser(user.id, {
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        phone: user.phone || "",
        enabled: !user.enabled
      });
      setError(false);
      setMessage("Statut de l'utilisateur modifié.");
      await loadUsers();
    } catch (err) {
      setError(true);
      setMessage(err.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Supprimer cet utilisateur ?")) return;

    try {
      await deleteUser(id);
      setError(false);
      setMessage("Utilisateur supprimé.");
      await loadUsers();
    } catch (err) {
      setError(true);
      setMessage(err.message);
    }
  }

  return (
    <main className="page">
      <div className="page-heading">
        <div>
          <h1>Gestion des utilisateurs</h1>
          <p className="muted">Gestion des comptes avec l'API GraphQL.</p>
        </div>
        <span className="api-label">GraphQL</span>
      </div>

      {message && (
        <p className={error ? "error-message" : "success-message"}>{message}</p>
      )}

      <section className="content-card">
        <h2>Créer un utilisateur</h2>
        <form className="data-form" onSubmit={handleCreate}>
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
              <label>Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required />
            </div>
            <div>
              <label>Téléphone</label>
              <input name="phone" value={form.phone} onChange={handleChange} />
            </div>
            <div>
              <label>Mot de passe</label>
              <input type="password" name="password" value={form.password} onChange={handleChange} minLength="6" required />
            </div>
          </div>
          <button className="primary-button">Créer l'utilisateur</button>
        </form>
      </section>

      <section className="content-card">
        <h2>Liste des utilisateurs</h2>

        {loading ? <p>Chargement...</p> : users.length === 0 ? (
          <p className="muted">Aucun utilisateur trouvé.</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nom complet</th>
                  <th>Email</th>
                  <th>Téléphone</th>
                  <th>État</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.firstName} {user.lastName}</td>
                    <td>{user.email}</td>
                    <td>{user.phone || "—"}</td>
                    <td>
                      <span className={user.enabled ? "status active" : "status inactive"}>
                        {user.enabled ? "Actif" : "Désactivé"}
                      </span>
                    </td>
                    <td className="table-actions">
                      <button className="small-button" onClick={() => handleStatus(user)}>
                        {user.enabled ? "Désactiver" : "Activer"}
                      </button>
                      <button className="small-button danger" onClick={() => handleDelete(user.id)}>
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

export default Users;