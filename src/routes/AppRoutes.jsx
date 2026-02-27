// import { Routes, Route } from "react-router-dom";
// import Login from "../features/auth/Login";
// import Register from "../features/auth/Register";
// import StudentDashboard from "../features/student/StudentDashboard";
// import AdminDashboard from "../features/admin/AdminDashboard";
// import StudentProfile from "../features/student/StudentProfile";
// import ProtectedRoute from "../components/ProtectedRoute";

// import ViewProfile from "../features/student/ViewProfile";
// import MyApplications from "../features/student/MyApplications";

// import Applications from "../features/admin/Applications";
// import AddInternship from "../features/admin/AddInternship";

// import NotFound from "../pages/NotFound";

// export default function AppRoutes() {
//   return (
//     <Routes>
//       {/* Public */}
//       <Route path="/" element={<Login />} />
//       <Route path="/register" element={<Register />} />

//       {/* Student */}
//       <Route
//         path="/student/profile"
//         element={
//           <ProtectedRoute role="student">
//             <StudentProfile />
//           </ProtectedRoute>
//         }
//       />

//       <Route
//         path="/student/dashboard"
//         element={
//           <ProtectedRoute role="student">
//             <StudentDashboard />
//           </ProtectedRoute>
//         }
//       />

//       {/* Admin */}
//       <Route
//         path="/admin/dashboard"
//         element={
//           <ProtectedRoute role="admin">
//             <AdminDashboard />
//           </ProtectedRoute>
//         }
//       />

//         <Route
//   path="/student/profile/view"
//   element={
//     <ProtectedRoute role="student">
//       <ViewProfile />
//     </ProtectedRoute>
//   }
// />

//     <Route
//   path="/student/applications"
//   element={
//     <ProtectedRoute role="student">
//       <MyApplications />
//     </ProtectedRoute>
//   }
// />

// {/* ============ */}
// <Route
//   path="/admin/applications"
//   element={
//     <ProtectedRoute role="admin">
//       <Applications />
//     </ProtectedRoute>
//   }
// />


// <Route
//   path="/admin/internships/add"
//   element={
//     <ProtectedRoute role="admin">
//       <AddInternship />
//     </ProtectedRoute>
//   }
// />




//       <Route path="*" element={<NotFound />} />
//     </Routes>
//   );
// }


import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import MyInternships from "../features/admin/MyInternships";

import Login from "../features/auth/Login";
import Register from "../features/auth/Register";
import ProtectedRoute from "../components/ProtectedRoute";

import StudentLayout from "../layouts/StudentLayout";
import AdminLayout from "../layouts/AdminLayout";

import StudentDashboard from "../features/student/StudentDashboard";
import MyApplications from "../features/student/MyApplications";
import ViewProfile from "../features/student/ViewProfile";
import StudentProfile from "../features/student/StudentProfile";

import AdminDashboard from "../features/admin/AdminDashboard";
import Applications from "../features/admin/Applications";
import AddInternship from "../features/admin/AddInternship";

import NotFound from "../pages/NotFound";
import PublicLayout from "../layouts/PublicLayout";

export default function AppRoutes() {
  return (
    <Routes>
         {/* 🌍 PUBLIC WEBSITE + AUTH */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* STUDENT PROFILE CREATION */}
      <Route
        path="/student/profile"
        element={
          <ProtectedRoute role="student">
            <StudentProfile />
          </ProtectedRoute>
        }
      />

      {/* STUDENT APP */}
      <Route
        element={
          <ProtectedRoute role="student">
            <StudentLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/applications" element={<MyApplications />} />
        <Route path="/student/profile/view" element={<ViewProfile />} />

      </Route>

      {/* ADMIN APP */}
      <Route
        element={
          <ProtectedRoute role="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/applications" element={<Applications />} />
        <Route path="/admin/internships/add" element={<AddInternship />} />
        <Route path="/admin/internships"
  element={<MyInternships />}
/>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
