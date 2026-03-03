import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

const normalizeStreamPayload = (p) => ({
    talent_id: p.talent_id ? Number(p.talent_id) : null,
    title: p.title || null,
    stream_date: p.stream_date || null,
    duration: p.duration ? `${p.duration} minutes` : null,   // KEY FIX
    view_count: p.view_count ? Number(p.view_count) : null,
    revenue: p.revenue ? Number(p.revenue) : null,
    stream_type: p.stream_type || null,
});


export const fetchStreams = async () => {
    const res = await API.get("/streams");
    return res.data;
};

export const createStream = (payload) => API.post("/streams", normalizeStreamPayload(payload));

export const updateStream = (id, payload) => API.put(`/streams/${id}`, normalizeStreamPayload(payload));

export const deleteStream = (id) => API.delete(`/streams/${id}`);