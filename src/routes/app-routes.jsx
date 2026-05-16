import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/main-layout.jsx";
import ProtectedRoute from "../components/common/protected-route.jsx";
import Home from "../pages/student/home.jsx";
import EventDetails from "../pages/student/event-details.jsx";
import MyRegistrations from "../pages/student/my-registrations.jsx";
import Login from "../pages/auth/login.jsx";
import Register from "../pages/auth/register.jsx";
import OrganizerDashboard from "../pages/organizer/organizer-dashboard.jsx";
import CreateEvent from "../pages/organizer/create-event.jsx";
import EditEvent from "../pages/organizer/edit-event.jsx";
import AdminDashboard from "../pages/admin/admin-dashboard.jsx";
import OrganizerRequests from "../pages/admin/organizer-requests.jsx";
import Users from "../pages/admin/users.jsx";
import NotFound from "../pages/not-found.jsx";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/events/:id" element={<EventDetails />} />

        <Route
          path="/my-registrations"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <MyRegistrations />
            </ProtectedRoute>
          }
        />

        <Route
          path="/organizer/dashboard"
          element={
            <ProtectedRoute allowedRoles={["organizer"]}>
              <OrganizerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/organizer/create"
          element={
            <ProtectedRoute allowedRoles={["organizer"]}>
              <CreateEvent />
            </ProtectedRoute>
          }
        />
        <Route
          path="/organizer/edit/:id"
          element={
            <ProtectedRoute allowedRoles={["organizer"]}>
              <EditEvent />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/organizer-requests"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <OrganizerRequests />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <Users />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
