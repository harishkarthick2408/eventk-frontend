import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { cancelRegistration, getMyRegisteredEvents } from "../../api/event.api.js";
import Loader from "../../components/common/loader.jsx";
import EmptyState from "../../components/common/empty-state.jsx";
import EventCard from "../../components/event/event-card.jsx";

const MyRegistrations = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);

  const loadEvents = async () => {
    try {
      const response = await getMyRegisteredEvents();
      setEvents(response.data.data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load registrations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleCancel = async (id) => {
    try {
      setActionId(id);
      await cancelRegistration(id);
      toast.success("Registration cancelled");
      await loadEvents();
    } catch (error) {
      toast.error(error.response?.data?.message || "Cancel failed");
    } finally {
      setActionId(null);
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!events.length) {
    return <EmptyState message="No registrations yet" />;
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {events.map((event) => (
        <EventCard
          key={event._id}
          event={event}
          action={
            <button
              type="button"
              onClick={() => handleCancel(event._id)}
              disabled={actionId === event._id}
              className="rounded-md bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600 disabled:opacity-60"
            >
              {actionId === event._id ? "Cancelling..." : "Cancel Registration"}
            </button>
          }
        />
      ))}
    </div>
  );
};

export default MyRegistrations;
