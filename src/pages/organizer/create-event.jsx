import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { createEvent } from "../../api/event.api.js";
import EventForm from "../../components/event/event-form.jsx";

const CreateEvent = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleCreate = async (data) => {
    try {
      setLoading(true);
      await createEvent(data);
      toast.success("Event created");
      navigate("/organizer/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Create failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Create Event</h1>
      <EventForm onSubmit={handleCreate} loading={loading} />
    </div>
  );
};

export default CreateEvent;
