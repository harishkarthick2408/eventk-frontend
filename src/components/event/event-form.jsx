import { useEffect, useState } from "react";

const EventForm = ({ onSubmit, initialData, loading }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    category: "",
    capacity: 100
  });
  const [posterFile, setPosterFile] = useState(null);
  const [posterPreview, setPosterPreview] = useState("");

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || "",
        description: initialData.description || "",
        date: initialData.date ? initialData.date.slice(0, 16) : "",
        location: initialData.location || "",
        category: initialData.category || "",
        capacity: initialData.capacity || 100
      });
      setPosterPreview(initialData.posterUrl || "");
    }
  }, [initialData]);

  useEffect(() => {
    return () => {
      if (posterPreview && posterPreview.startsWith("blob:")) {
        URL.revokeObjectURL(posterPreview);
      }
    };
  }, [posterPreview]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "capacity" ? Number(value) : value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const payload = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      payload.append(key, value);
    });
    if (posterFile) {
      payload.append("poster", posterFile);
    }
    onSubmit(payload);
  };

  const handlePosterChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    setPosterFile(file);
    const previewUrl = URL.createObjectURL(file);
    setPosterPreview(previewUrl);
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-lg bg-white p-6 shadow">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="md:col-span-2">
          <label className="text-sm font-medium text-slate-700">Title</label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2"
            required
          />
        </div>
        <div className="md:col-span-2">
          <label className="text-sm font-medium text-slate-700">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2"
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">Date</label>
          <input
            type="datetime-local"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2"
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">Location</label>
          <input
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2"
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">Category</label>
          <input
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">Capacity</label>
          <input
            type="number"
            name="capacity"
            min={1}
            value={formData.capacity}
            onChange={handleChange}
            className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2"
          />
        </div>
        <div className="md:col-span-2">
          <label className="text-sm font-medium text-slate-700">Event Poster</label>
          <input
            type="file"
            accept="image/*"
            onChange={handlePosterChange}
            className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2"
            required={!initialData}
          />
          {posterPreview ? (
            <img
              src={posterPreview}
              alt="Event poster preview"
              className="mt-3 h-48 w-full rounded-lg object-cover"
            />
          ) : null}
        </div>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="mt-6 rounded-md bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Saving..." : "Save Event"}
      </button>
    </form>
  );
};

export default EventForm;
