import { logout } from "../lib/auth";
import { useNavigate } from "react-router-dom";
import "../styles/profile.css";

export default function Profile() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="container">
      <div className="profile-card">
        <img
          src="https://avatars.githubusercontent.com/u/9919?s=200&v=4"
          alt="User avatar"
          className="profile-avatar"
        />
        <h1 className="page-title">Мій профіль 👤</h1>
        <p className="profile-greeting">
          Вітаю, <b>Admin</b>! Ви успішно увійшли в систему.
        </p>

        <div className="profile-info">
          <h2>Особиста інформація</h2>
          <ul className="list">
            <li><b>Ім’я користувача:</b> Admin</li>
            <li><b>Email:</b> admin@example.com</li>
            <li><b>Роль:</b> Адміністратор</li>
            <li><b>Статус:</b> Авторизований ✅</li>
          </ul>

          <h2>Активність</h2>
          <ul className="list">
            <li>🕓 Останній вхід: {new Date().toLocaleString("uk-UA")}</li>
            <li>📅 Кількість сеансів: 12</li>
            <li>📊 Рівень доступу: повний</li>
          </ul>
        </div>

        <button className="button danger logout-btn" onClick={handleLogout}>
          Вийти з профілю
        </button>

        <p className="muted profile-footer">
          Дякуємо, що користуєтесь нашим React-додатком! 🙌
        </p>
      </div>
    </div>
  );
}
