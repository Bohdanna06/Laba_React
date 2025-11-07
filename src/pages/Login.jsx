import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { isAuthed, login } from "../lib/auth";
import "../styles/form.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  
  useEffect(() => {
    if (isAuthed()) navigate("/profile", { replace: true });
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = login(username, password);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    const redirectTo = location.state?.from?.pathname || "/profile";
    navigate(redirectTo, { replace: true });
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="login-title">Авторизація 🔐</h1>
        <p className="login-subtitle">Увійдіть, щоб отримати доступ до профілю</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <label>
            Логін
            <input
              className="input"
              placeholder="Введіть ім’я користувача"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </label>

          <label>
            Пароль
            <input
              className="input"
              type="password"
              placeholder="Введіть пароль"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          {error && <div className="error">{error}</div>}

          <button type="submit" className="button login-btn">
            Увійти
          </button>

          <small className="helper">
            Тестові дані: <b>Admin</b> / <b>12345</b>
          </small>
        </form>
      </div>
    </div>
  );
}
