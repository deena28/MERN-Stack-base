import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAppSelector } from "./hooks";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import NoteFormPage from "./pages/NoteFormPage";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const token = useAppSelector((state) => state.auth.token);

  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route path="/login" element={token ? <Navigate to="/" /> : <LoginPage />} />
          <Route path="/register" element={token ? <Navigate to="/" /> : <RegisterPage />} />
          <Route path="/" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/new" element={<ProtectedRoute><NoteFormPage /></ProtectedRoute>} />
          <Route path="/edit/:id" element={<ProtectedRoute><NoteFormPage /></ProtectedRoute>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
