import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { getEventById, registerForEvent, cancelRegistration } from "../../api/event.api.js";
import Loader from "../../components/common/loader.jsx";
import { useAuth } from "../../context/auth-context.jsx";

const EventDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    const loadEvent = async () => {
      try {
        const response = await getEventById(id);
        setEvent(response.data.data);
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to load event");
      } finally {
        setLoading(false);
      }
    };

    loadEvent();
  }, [id]);

  const isStudent = user?.role === "student";
  const isRegistered = useMemo(() => {
    if (!user || !event) return false;
    return event.participants.some((participant) => participant === user._id);
  }, [event, user]);

  const isFull = event && event.participants.length >= event.capacity;

  const handleRegister = async () => {
    try {
      setActionLoading(true);
      const response = await registerForEvent(id);
      setEvent(response.data.data);
      toast.success("Registered successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setActionLoading(false);
    }
  };

  const handleCancel = async () => {
    try {
      setActionLoading(true);
      const response = await cancelRegistration(id);
      setEvent(response.data.data);
      toast.success("Registration cancelled");
    } catch (error) {
      toast.error(error.response?.data?.message || "Cancel failed");
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!event) {
    return null;
  }

  return (
    <div className="space-y-6 rounded-lg bg-white p-6 shadow">
      {event.posterUrl ? (
        <img
          src={event.posterUrl}
          alt={event.title}
          className="h-64 w-full rounded-lg object-cover"
        />
      ) : null}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">{event.title}</h1>
        <p className="mt-1 text-slate-600">{event.description}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <p className="text-sm text-slate-500">Date</p>
          <p className="font-medium">{new Date(event.date).toLocaleString()}</p>
        </div>
        <div>
          <p className="text-sm text-slate-500">Location</p>
          <p className="font-medium">{event.location}</p>
        </div>
        <div>
          <p className="text-sm text-slate-500">Category</p>
          <p className="font-medium">{event.category || "General"}</p>
        </div>
        <div>
          <p className="text-sm text-slate-500">Organizer</p>
          <p className="font-medium">{event.organizer?.name || "Unknown"}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
          {event.participants.length} / {event.capacity} seats filled
        </span>
        {isStudent && !isRegistered ? (
          <button
            type="button"
            onClick={handleRegister}
            disabled={actionLoading || isFull}
            className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isFull ? "Event Full" : actionLoading ? "Registering..." : "Register"}
          </button>
        ) : null}
        {isStudent && isRegistered ? (
          <button
            type="button"
            onClick={handleCancel}
            disabled={actionLoading}
            className="rounded-md bg-red-500 px-4 py-2 text-white hover:bg-red-600 disabled:opacity-60"
          >
            {actionLoading ? "Cancelling..." : "Cancel Registration"}
          </button>
        ) : null}
      </div>
    </div>
  );
};

export default EventDetails;
