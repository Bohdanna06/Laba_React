import { NavLink, Link, useNavigate } from "react-router-dom";
import { isAuthed, logout } from "../lib/auth";
import "../styles/navbar.css";

export default function NavBar() {
  const authed = isAuthed();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        {/* Ліва частина — назва або логотип */}
        <Link to="/" className="brand">React Demo</Link>

        {/* Центральна частина — навігація */}
        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => isActive ? "active" : undefined}>
            Головна
          </NavLink>
          <NavLink to="/news" className={({ isActive }) => isActive ? "active" : undefined}>
            Новини
          </NavLink>
          <NavLink to="/profile" className={({ isActive }) => isActive ? "active" : undefined}>
            Профіль
          </NavLink>
        </nav>

        {/* Права частина — кнопка */}
        <div className="auth-btn">
          {authed ? (
            <button className="button logout" onClick={handleLogout}>
              Вийти
            </button>
          ) : (
            <Link className="button login" to="/login">
              Увійти
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
