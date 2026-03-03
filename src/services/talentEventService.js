// frontend/services/talentEventService.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const fetchTalentEvents = async () => {
  const res = await API.get("/talent-events");
  return res.data;
};

export const createTalentEvent = (payload) =>
  API.post("/talent-events", payload);

export const updateTalentEvent = (payload) =>
  API.put("/talent-events", payload);

export const deleteTalentEvent = (talent_id, event_id) =>
  API.delete("/talent-events", {
    data: { talent_id, event_id },
  });
