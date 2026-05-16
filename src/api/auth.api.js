import api from "./axios.js";

export const registerUser = (data) => api.post("/auth/register", data);

export const loginUser = (data) => api.post("/auth/login", data);

export const fetchCurrentUser = () => api.get("/auth/me");

export const applyAsOrganizer = () => api.put("/auth/apply-organizer");
