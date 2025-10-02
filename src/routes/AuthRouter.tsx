import { Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import { useAuth } from "../context/AuthContext";

const AuthRouter = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      {/* ✅ Change from "/" to "/login" */}
      <Route
        path="/login"
        element={
          isAuthenticated ? <Navigate to="/home" replace /> : <LoginPage />
        }
      />
      
      {/* ✅ Redirect any unknown path to /login */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default AuthRouter;
