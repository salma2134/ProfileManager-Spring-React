import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Contact,
  ShieldCheck,
  ArrowRight
} from "lucide-react";

import { getUsers } from "../services/userService";
import { getProfiles } from "../services/profileService";

function Dashboard() {
  const role = localStorage.getItem("userRole") || "USER";
  const email = localStorage.getItem("userEmail") || "Utilisateur";
  const isAdmin = role === "ADMIN";

  const [usersCount, setUsersCount] = useState("...");
  const [profilesCount, setProfilesCount] = useState("...");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadData() {
      try {
        if (isAdmin) {
          const [users, profiles] = await Promise.all([
            getUsers(),
            getProfiles()
          ]);

          if (!active) return;

          setUsersCount(users.length);
          setProfilesCount(profiles.length);
        } else {
          const profiles = await getProfiles();

          if (!active) return;
          setProfilesCount(profiles.length);
        }
      } catch (err) {
        if (active) setError(err.message);
      }
    }

    loadData();

    return () => {
      active = false;
    };
  }, [isAdmin]);

  return (
    <main className="page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">
            {isAdmin ? "ESPACE ADMINISTRATION" : "ESPACE PERSONNEL"}
          </span>
          <h1>Tableau de bord</h1>
          <p className="muted">
            Bienvenue, {email.split("@")[0]}.
          </p>
        </div>

        <span className={`role-badge ${isAdmin ? "admin" : "user"}`}>
          <ShieldCheck size={15} />
          {isAdmin ? "Administrateur" : "Utilisateur"}
        </span>
      </div>

      {error && <p className="error-message">{error}</p>}

      {isAdmin ? (
        <>
          <section className="stats-grid">
            <article className="stat-card">
              <div className="stat-icon orange"><Users /></div>
              <span>Nombre d'utilisateurs</span>
              <strong>{usersCount}</strong>
              <small>Comptes enregistrés</small>
            </article>

            <article className="stat-card">
              <div className="stat-icon blue"><Contact /></div>
              <span>Nombre de profils</span>
              <strong>{profilesCount}</strong>
              <small>Profils enregistrés</small>
            </article>
          </section>

          <section className="content-card">
            <div className="section-heading">
              <div>
                <h2>Administration</h2>
                <p className="muted">Accès rapide aux fonctionnalités.</p>
              </div>
            </div>

            <div className="quick-links-grid">
              <Link to="/users" className="feature-link">
                <div className="feature-icon"><Users /></div>
                <div>
                  <strong>Gestion des utilisateurs</strong>
                  <p>Créer, consulter et gérer les comptes.</p>
                </div>
                <ArrowRight className="feature-arrow" />
              </Link>

              <Link to="/profiles" className="feature-link">
                <div className="feature-icon"><Contact /></div>
                <div>
                  <strong>Gestion des profils</strong>
                  <p>Consulter et gérer les profils associés.</p>
                </div>
                <ArrowRight className="feature-arrow" />
              </Link>
            </div>
          </section>
        </>
      ) : (
        <>
          <section className="welcome-card">
            <div className="welcome-icon"><Contact size={30} /></div>
            <h2>Bienvenue dans votre espace personnel</h2>
            <p>
              Vous pouvez consulter et modifier vos informations personnelles.
              Vos données sont protégées par une authentification sécurisée.
            </p>
            <Link className="primary-button" to="/my-profile">
              Consulter mon profil <ArrowRight size={17} />
            </Link>
          </section>

         
        </>
      )}
    </main>
  );
}

export default Dashboard;