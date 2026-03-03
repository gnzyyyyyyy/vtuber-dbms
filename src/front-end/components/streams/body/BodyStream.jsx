import React, {useState, useEffect} from "react";
import { fetchStreams, createStream, updateStream, deleteStream } from "../../../../services/streamServices";
import { fetchTalents } from "../../../../services/talentServices";
import "./BodyStream.css";

const BodyStream = () => {
    const [streams, setStreams] = useState([]);
    const [talents, setTalents] = useState([]);
    const [errorMsg, setErrorMsg] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editStreamId, setEditStreamId] = useState(null);
    const [showConfirm, setShowConfirm] = useState(false);
    const [streamToRemove, setStreamToRemove] = useState(null);
    

    const [newStream, setNewStream] = useState({
        talent_id: "",
        title: "",
        stream_date: "",
        duration: "",
        view_count: "",
        revenue: "",
        stream_type: "",
    });

    useEffect(() => {
        loadStreams();
        loadTalents();
    }, []);

    const loadStreams = async () => {
        try {
            let data = await fetchStreams();
            setStreams(data);
        } catch (err) {
            console.error(err);
        }
    };

    const loadTalents = async () => {
        try {
            const data = await fetchTalents();
            setTalents(data);
        } catch (err) {
            console.error("Failed to load talents:", err);
        }
    };

    const formatDuration = (interval) => {
        if (!interval) return "-";

        if (typeof interval === "string") {
            return interval; // send INTERVAL as string
        }

        // If PostgreSQL sends INTERVAL as object {hours, minutes, seconds}
        const h = interval.hours ?? 0;
        const m = interval.minutes ?? 0;
        const s = interval.seconds ?? 0;

        return `${h}h ${m}m ${s}s`;
    };



    const handleChange = (e) => {
        const { name, value } = e.target;
        setNewStream({ ...newStream, [name]: value });
    };

    const handleAddStream = async () => {
        try {
            await createStream(newStream);
            await loadStreams();
            closeForm();
        } catch (err) {
            console.error("Add failed:", err);
        }
    };

    const handleEdit = (stream_id) => {
        const s = streams.find((s) => s.stream_id === stream_id);
        setNewStream({
            talent_id: s.talent_id,
            title: s.title,
            stream_date: s.stream_date?.slice(0, 10),
            duration: s.duration,
            view_count: s.view_count,
            revenue: s.revenue, 
            stream_type: s.stream_type,
        });
        setEditStreamId(stream_id);
        setIsEditing(true);
        setShowForm(true);
    };

    const handleUpdateStream = async () => {
        try {
            await updateStream(editStreamId, newStream);
            await loadStreams();
            closeForm();
            setErrorMsg("");
        } catch (err) {
            setErrorMsg(err.response?.data?.error || "Update failed");
        }
    };

    const handleRemove = (stream_id) => {
        setStreamToRemove(stream_id);
        setShowConfirm(true);
    };

    const confirmRemove = async () => {
        try {
            await deleteStream(streamToRemove);
            await loadStreams();
            setShowConfirm(false);
        } catch (err) {
            console.error("Delete failed:", err);
        }
        setShowConfirm(false);
    };

    const closeForm = () => {
        setShowForm(false);
        setIsEditing(false);
        setEditStreamId(null);
        setNewStream({
            talent_id: "",
            title: "",
            stream_date: "",
            duration: "",
            view_count: "",
            revenue: "",
            stream_type: "",
        })
    };

    return (
        <div className="talents-container">
            {/* Title */}
            <h2 className="talent-title">Streams Information</h2>

            {/* Buttons + Search */}
            <div className="top-controls">
                <div className="button-group">
                    <button className="btn add" onClick={() => setShowForm(true)}>
                        Add Stream
                    </button>
                </div>

                <div className="search-container">
                    <input type="text" placeholder="Search" />
                    <span className="search-icon">🔍</span>
                </div>
            </div>

            {/* Table */}
            <div className="table-wrapper">
                <table className="talent-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Talent Name</th>
                            <th>Title</th>
                            <th>Stream Date</th>
                            <th>Duration</th>
                            <th>View Count</th>
                            <th>Revenue</th>
                            <th>Stream Type</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {streams.map((s) => (
                            <tr key={s.stream_id}>
                                <td>{s.stream_id}</td>
                                <td>{s.talent_stage_name} ({s.talent_id})</td>
                                <td>{s.title}</td>
                                <td>{s.stream_date?.slice(0, 10)}</td>
                                <td>{formatDuration(s.duration)}</td>
                                <td>{s.view_count}</td>
                                <td>{s.revenue}</td>
                                <td>{s.stream_type}</td>
                                <td>
                                    <button className="edit-btn" onClick={() => handleEdit(s.stream_id)}>
                                        Edit
                                    </button>
                                    <button className="remove-btn" onClick={() => handleRemove(s.stream_id)}>
                                        Remove
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Add and Edit Modal */}
            {showForm && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>{isEditing ? "Edit Talent" : "Add Talent"}</h3>

                        {[
                            {name: "talent_id", type: "number" },
                            {name: "title", type: "text" },
                            {name: "stream_date", type: "date" },
                            {name: "duration", type: "number" },
                            {name: "view_count", type: "number" },
                            {name: "revenue", type: "number" },
                            {name: "stream_type", type: "text" },
                        ].map(({ name, type }) => (
                            <div className="form-group" key={name}>
                                <label>{name.replace("_", " ")}:</label>
                                 {name === "talent_id" ? (
                                    <select name="talent_id" value={newStream.talent_id} onChange={handleChange}>
                                        <option value="">-- Select Talent --</option>
                                        {talents.map((t) => (
                                            <option key={t.talent_id} value={t.talent_id}>
                                                {t.talent_stage_name} ({t.talent_id})
                                            </option>
                                        ))}
                                    </select>
                                ) : (
                                <input 
                                type={type}
                                name={name}
                                value={newStream[name]}
                                onChange={handleChange}
                                />
                                )}
                            </div>
                        ))}

                        <div className="modal-actions">
                            <button className="btn add" onClick={isEditing ? handleUpdateStream : handleAddStream }>
                                {isEditing ? "Update" : "Add"}
                            </button>

                            <button className="btn back" onClick={closeForm}>
                                Back
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Confirm Remove Modal */}
            {showConfirm && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>Confirm Remove</h3>
                        <p>Remove this Stream?</p>
                        <div className="modal-actions">
                            <button className="remove-btn" onClick={confirmRemove}>
                                Yes
                            </button>
                            <button className="back-btn" onClick={() => setShowConfirm(false)}>
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {errorMsg && (
            <p style={{ color: "red", fontWeight: "600" }}>
                ⚠ {errorMsg}
            </p>
            )}

        </div>
    );
};

export default BodyStream;
