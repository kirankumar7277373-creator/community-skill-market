import { Link, NavLink, useNavigate } from "react-router-dom";
import { Bell, MessageCircle, Search, ShieldCheck, UserRound } from "lucide-react";

import { useAuth } from "../context/AuthContext.jsx";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle.jsx";

const navItems = [
  ["/skills", "Search", Search],
  ["/add-skill", "Add Skill", UserRound],
  ["/chat", "Chat", MessageCircle],
  ["/notifications", "Notifications", Bell],

  ["/admin", "Admin", ShieldCheck]
];


export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  const goToSkills = (query) => {
    const trimmed = (query ?? "").trim();
    navigate(`/skills${trimmed ? `?q=${encodeURIComponent(trimmed)}` : ""}`);
  };

  return (
    <header className="topbar">
      <Link to="/" className="brand">SkillMarket</Link>

      <nav>
        {navItems.map(([path, label, Icon]) => (
          <NavLink key={path} to={path} className={({ isActive }) => isActive ? "active" : ""}>
            <Icon size={17} /> {label}
          </NavLink>
        ))}
      </nav>

      <div className="account-actions">
        <form
          className="navbar-search"
          onSubmit={(e) => {
            e.preventDefault();
            goToSkills(q);
          }}
        >
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search skills..."
          />
          <button className="primary" type="submit">
            <Search size={17} />
          </button>
        </form>

        <ThemeToggle />

        {user ? (
          <>
            <Link to="/profile" className="profile-pill">{user.name}</Link>
            <button onClick={logout}>Logout</button>
          </>
        ) : <Link to="/login" className="primary-link">Login</Link>}
      </div>
    </header>
  );
}

