import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getAllEvents } from "../../api/event.api.js";
import Loader from "../../components/common/loader.jsx";
import EmptyState from "../../components/common/empty-state.jsx";
import EventCard from "../../components/event/event-card.jsx";

const Home = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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

    loadEvents();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (!events.length) {
    return <EmptyState message="No events available yet" />;
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <EventCard key={event._id} event={event} />
      ))}
    </div>
  );
};

export default Home;
