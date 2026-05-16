import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { getEventById, updateEvent } from "../../api/event.api.js";
import EventForm from "../../components/event/event-form.jsx";
import Loader from "../../components/common/loader.jsx";

const EditEvent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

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

  const handleUpdate = async (data) => {
    try {
      setSaving(true);
      await updateEvent(id, data);
      toast.success("Event updated");
      navigate("/organizer/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Edit Event</h1>
      <EventForm onSubmit={handleUpdate} initialData={event} loading={saving} />
    </div>
  );
};

export default EditEvent;
