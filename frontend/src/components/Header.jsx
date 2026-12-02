import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Contact,
  LogOut,
  Search,
  ShieldCheck
} from "lucide-react";
import { logout, getCurrentUser } from "../services/authService";
import { useEffect, useState } from "react";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = localStorage.getItem("userEmail") || "Utilisateur";
  const [role, setRole] = useState(localStorage.getItem("userRole") || "USER");

  useEffect(() => {
    let active = true;

    getCurrentUser()
      .then(account => {
        if (!active) return;

        const currentRole = account.roles?.includes("ADMIN")
          ? "ADMIN"
          : "USER";

        setRole(currentRole);
        localStorage.setItem("userRole", currentRole);
      })
      .catch(() => {
        logout();
        navigate("/login");
      });

    return () => {
      active = false;
    };
  }, [navigate]);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  function handleSearch(event) {
    if (event.key !== "Enter") return;

    const value = event.target.value.toLowerCase();

    if (value.includes("tableau")) navigate("/");
    else if (value.includes("profil") && role === "ADMIN") navigate("/profiles");
    else if (value.includes("profil")) navigate("/my-profile");
    else if (value.includes("utilisateur") && role === "ADMIN") navigate("/users");
  }

  const links = [
    { path: "/", label: "Tableau de bord", icon: LayoutDashboard },
    ...(role === "ADMIN"
      ? [
          { path: "/users", label: "Utilisateurs", icon: Users },
          { path: "/profiles", label: "Tous les profils", icon: Contact }
        ]
      : []),
    { path: "/my-profile", label: "Mon profil", icon: Contact }
  ];

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <Link to="/" className="brand">
          <span className="brand-icon">P</span>
          <span>ProfileManager</span>
        </Link>

        <p className="sidebar-label">MENU PRINCIPAL</p>

        <nav className="sidebar-nav">
          {links.map(item => {
            const Icon = item.icon;
            const active = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${active ? "active" : ""}`}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="account-role">
            <ShieldCheck size={19} />
            <span>{role === "ADMIN" ? "Administrateur" : "Utilisateur"}</span>
          </div>

          <button className="logout-link" onClick={handleLogout}>
            <LogOut size={19} />
            <span>Déconnexion</span>
          </button>
        </div>
      </aside>

      <div className="main-layout">
        <header className="topbar">
          <div className="search-box">
            <Search size={18} />
            <input
              placeholder="Rechercher une page..."
              onKeyDown={handleSearch}
            />
          </div>

          <div className="topbar-user">
            <div className="avatar">{email.charAt(0).toUpperCase()}</div>
            <div className="user-info">
              <strong>{email.split("@")[0]}</strong>
              <span>{role === "ADMIN" ? "Administrateur" : "Mon compte"}</span>
            </div>
          </div>
        </header>

        <div className="content-area">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Header;