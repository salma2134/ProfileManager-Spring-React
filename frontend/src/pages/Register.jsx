import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../services/authService";

function Register() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: ""
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const result = await register(form);
      setError(false);
      setMessage(result.message || "Compte créé avec succès.");

      setTimeout(() => navigate("/login"), 1200);
    } catch (err) {
      setError(true);
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>ProfileManager</h1>
        <h2>Créer un compte</h2>
        <p className="muted">Remplissez les informations ci-dessous.</p>

        <label>Prénom</label>
        <input name="firstName" value={form.firstName} onChange={handleChange} required />

        <label>Nom</label>
        <input name="lastName" value={form.lastName} onChange={handleChange} required />

        <label>Téléphone</label>
        <input name="phone" value={form.phone} onChange={handleChange} />

        <label>Email</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} required />

        <label>Mot de passe</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          minLength="6"
          required
        />

        {message && (
          <p className={error ? "error-message" : "success-message"}>{message}</p>
        )}

        <button className="primary-button" disabled={loading}>
          {loading ? "Création..." : "S'inscrire"}
        </button>

        <p className="auth-footer">
          Vous avez déjà un compte ? <Link to="/login">Se connecter</Link>
        </p>
      </form>
    </main>
  );
}

export default Register;