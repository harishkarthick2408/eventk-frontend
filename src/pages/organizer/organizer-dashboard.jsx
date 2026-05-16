import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { getAllEvents, deleteEvent } from "../../api/event.api.js";
import Loader from "../../components/common/loader.jsx";
import EmptyState from "../../components/common/empty-state.jsx";
import { useAuth } from "../../context/auth-context.jsx";

const OrganizerDashboard = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);

  const loadEvents = async () => {
    try {
      const response = await getAllEvents();
      setEvents(response.data.data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load events");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const myEvents = useMemo(() => {
    return events.filter((event) => event.organizer?._id === user?._id);
  }, [events, user]);

  const handleDelete = async (id) => {
    const shouldDelete = window.confirm("Delete this event?");
    if (!shouldDelete) {
      return;
    }

    try {
      setActionId(id);
      await deleteEvent(id);
      toast.success("Event deleted");
      await loadEvents();
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed");
    } finally {
      setActionId(null);
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!myEvents.length) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Organizer Dashboard</h1>
          <Link
            to="/organizer/create"
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Create Event
          </Link>
        </div>
        <EmptyState message="No events created yet" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Organizer Dashboard</h1>
        <Link
          to="/organizer/create"
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Create Event
        </Link>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Participants</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {myEvents.map((event) => (
              <tr key={event._id} className="border-t border-slate-200">
                <td className="px-4 py-3 font-medium text-slate-800">{event.title}</td>
                <td className="px-4 py-3 text-slate-600">
                  {new Date(event.date).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 text-slate-600">
                  {event.participants.length} / {event.capacity}
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-2">
                    <Link
                      to={`/organizer/edit/${event._id}`}
                      className="rounded-md bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
                    >
                      Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDelete(event._id)}
                      disabled={actionId === event._id}
                      className="rounded-md bg-red-50 px-3 py-1 text-xs font-semibold text-red-600 disabled:opacity-60"
                    >
                      {actionId === event._id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrganizerDashboard;
