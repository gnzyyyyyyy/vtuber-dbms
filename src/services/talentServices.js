import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

export const fetchTalents = async () => {
  const res = await API.get("/talents");
  return res.data;
};

export const createTalent = (payload) => API.post("/talents", payload);
export const updateTalent = (id, payload) => API.put(`/talents/${id}`, payload);
export const deleteTalent = (id) => API.delete(`/talents/${id}`);
