import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
const LoginPage = lazy(() => import("./pages/LoginPage"));
import RegisterPage from "./pages/RegisterPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import TalentDashboard from "./pages/talent/TalentDashboard";
import NotFoundPage from "./pages/NotFoundPage";
import SubmissionHistory from "./pages/talent/SubmissionHistory";
import SubmissionsPage from "./pages/admin/SubmissionsPage";
// "Unauthorized" message — confusing UX for the user
const PrivateRoute = ({ children, role }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/login" replace />;
  return children;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route
              path="/admin/dashboard"
              element={
                <PrivateRoute role="Admin">
                  <AdminDashboard />
                </PrivateRoute>
              }
            />

            <Route
              path="/admin/tasks"
              element={
                <PrivateRoute role="Admin">
                  <AdminDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/talent/dashboard"
              element={
                <PrivateRoute role="Talent">
                  <TalentDashboard />
                </PrivateRoute>
              }
            />

            <Route
              path="/talent/history"
              element={
                <PrivateRoute role="Talent">
                  <SubmissionHistory />
                </PrivateRoute>
              }
            />

            <Route
              path="/admin/submissions"
              element={
                <PrivateRoute role="Admin">
                  <SubmissionsPage />
                </PrivateRoute>
              }
            />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
