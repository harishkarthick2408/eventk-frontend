import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { getAllUsers, getPendingOrganizers } from "../../api/admin.api.js";
import Loader from "../../components/common/loader.jsx";

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ users: 0, events: 0, pending: 0 });

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [usersResponse, pendingResponse] = await Promise.all([
          getAllUsers(),
          getPendingOrganizers()
        ]);
        const users = usersResponse.data.data.users;
        const totalEvents = usersResponse.data.data.totalEvents;
        const pending = pendingResponse.data.data.length;

        setStats({ users: users.length, events: totalEvents, pending });
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg bg-white p-5 shadow">
          <p className="text-sm text-slate-500">Total Users</p>
          <p className="text-2xl font-bold text-slate-900">{stats.users}</p>
        </div>
        <div className="rounded-lg bg-white p-5 shadow">
          <p className="text-sm text-slate-500">Total Events</p>
          <p className="text-2xl font-bold text-slate-900">{stats.events}</p>
        </div>
        <div className="rounded-lg bg-white p-5 shadow">
          <p className="text-sm text-slate-500">Pending Requests</p>
          <p className="text-2xl font-bold text-slate-900">{stats.pending}</p>
        </div>
      </div>

      <div className="flex gap-4">
        <Link
          to="/admin/organizer-requests"
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Organizer Requests
        </Link>
        <Link
          to="/admin/users"
          className="rounded-md border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
        >
          Manage Users
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
