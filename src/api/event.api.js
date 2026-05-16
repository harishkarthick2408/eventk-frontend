import api from "./axios.js";

export const getAllEvents = () => api.get("/events");

export const getEventById = (id) => api.get(`/events/${id}`);

export const createEvent = (data) =>
	api.post("/events", data, { headers: { "Content-Type": "multipart/form-data" } });

export const updateEvent = (id, data) =>
	api.put(`/events/${id}`, data, { headers: { "Content-Type": "multipart/form-data" } });

export const deleteEvent = (id) => api.delete(`/events/${id}`);

export const registerForEvent = (id) => api.post(`/events/${id}/register`);

export const cancelRegistration = (id) => api.delete(`/events/${id}/register`);

export const getMyRegisteredEvents = () => api.get("/events/my/registered");
