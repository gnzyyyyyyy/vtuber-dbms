import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

export const fetchEvents = async () => {
  const res = await API.get("/events");
  return res.data;
};

export const createEvent = (payload) =>
  API.post("/events", payload);

export const updateEvent = (id, payload) =>
  API.put(`/events/${id}`, payload);

export const deleteEvent = (id) =>
  API.delete(`/events/${id}`);
