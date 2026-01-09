import { Routes, Route } from "react-router-dom";
import Login from "../features/auth/Login";
import Register from "../features/auth/Register";
import StudentDashboard from "../features/student/StudentDashboard";
import AdminDashboard from "../features/admin/AdminDashboard";
import NotFound from "../pages/NotFound";
// import Login from "../features/auth/Login";
// import Register from "../features/auth/Register";
// import StudentDashboard from "../features/student/StudentDashboard";
// import AdminDashboard from "../features/admin/AdminDashboard";
// import NotFound from "../pages/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/student/dashboard" element={<StudentDashboard />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
