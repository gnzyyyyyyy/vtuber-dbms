import axios from "axios"

const API = axios.create({ baseURL: "http://localhost:5000/api" });

export const fetchStaffs = async () => {
    const res = await API.get("/staffs");
    return res.data;
};

export const createStaff = (payload) => API.post("/staffs", payload);

export const updateStaff = (id, payload) => API.put(`/staffs/${id}`, payload);

export const deleteStaff = (id) => API.delete(`/staffs/${id}`);