import api from "./axios.js";

export const getPendingOrganizers = () => api.get("/admin/organizers/pending");

export const approveOrganizer = (id) => api.put(`/admin/organizers/${id}/approve`);

export const rejectOrganizer = (id) => api.put(`/admin/organizers/${id}/reject`);

export const getAllUsers = () => api.get("/admin/users");
