import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../services/authService";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      await login(email, password);
      navigate("/");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>ProfileManager</h1>
        <h2>Connexion</h2>
        <p className="muted">Connectez-vous à votre espace personnel.</p>

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={event => setEmail(event.target.value)}
          placeholder="exemple@email.com"
          required
        />

        <label>Mot de passe</label>
        <input
          type="password"
          value={password}
          onChange={event => setPassword(event.target.value)}
          placeholder="Votre mot de passe"
          required
        />

        {message && <p className="error-message">{message}</p>}

        <button className="primary-button" disabled={loading}>
          {loading ? "Connexion..." : "Se connecter"}
        </button>

        <p className="auth-footer">
          Pas encore de compte ? <Link to="/register">Créer un compte</Link>
        </p>
      </form>
    </main>
  );
}

export default Login;