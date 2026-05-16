import { NavLink, Link } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../../context/auth-context.jsx";
import { applyAsOrganizer } from "../../api/auth.api.js";

const Navbar = () => {
  const { user, logout, setUser } = useAuth();
  const [applying, setApplying] = useState(false);

  const handleApplyOrganizer = async () => {
    try {
      setApplying(true);
      const response = await applyAsOrganizer();
      setUser(response.data.data);
      toast.success("Organizer request submitted");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to apply");
    } finally {
      setApplying(false);
    }
  };

  return (
    <nav className="sticky top-0 z-10 w-full bg-white shadow-sm">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link to="/" className="text-xl font-bold text-blue-700">
          EventK
        </Link>

        <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-700">
          <NavLink to="/" className="hover:text-blue-700">
            Home
          </NavLink>

          {!user ? (
            <>
              <NavLink to="/login" className="hover:text-blue-700">
                Login
              </NavLink>
              <NavLink to="/register" className="hover:text-blue-700">
                Register
              </NavLink>
            </>
          ) : null}

          {user?.role === "student" ? (
            <>
              <NavLink to="/my-registrations" className="hover:text-blue-700">
                My Registrations
              </NavLink>
              {user.organizerStatus === "none" || user.organizerStatus === "rejected" ? (
                <button
                  type="button"
                  onClick={handleApplyOrganizer}
                  disabled={applying}
                  className="rounded-md bg-blue-600 px-3 py-1.5 text-white hover:bg-blue-700 disabled:opacity-60"
                >
                  {applying ? "Applying..." : "Apply as Organizer"}
                </button>
              ) : (
                <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
                  {user.organizerStatus === "pending" ? "Organizer Pending" : "Organizer Approved"}
                </span>
              )}
            </>
          ) : null}

          {user?.role === "organizer" ? (
            <>
              <NavLink to="/organizer/dashboard" className="hover:text-blue-700">
                Dashboard
              </NavLink>
              <NavLink to="/organizer/create" className="hover:text-blue-700">
                Create Event
              </NavLink>
            </>
          ) : null}

          {user?.role === "admin" ? (
            <>
              <NavLink to="/admin/dashboard" className="hover:text-blue-700">
                Dashboard
              </NavLink>
              <NavLink to="/admin/organizer-requests" className="hover:text-blue-700">
                Organizer Requests
              </NavLink>
              <NavLink to="/admin/users" className="hover:text-blue-700">
                Users
              </NavLink>
            </>
          ) : null}

          {user ? (
            <button
              type="button"
              onClick={logout}
              className="rounded-md border border-slate-200 px-3 py-1.5 text-slate-700 hover:bg-slate-100"
            >
              Logout
            </button>
          ) : null}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
