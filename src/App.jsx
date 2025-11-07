import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import News from "./pages/News";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import "./styles/layout.css";


export default function App() {
  return (
    <>
      <NavBar />
      <div style={{padding: 16}}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/news" element={<News />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          {}
          <Route path="*" element={<h2>Сторінку не знайдено</h2>} />
        </Routes>
      </div>
    </>
  );
}
