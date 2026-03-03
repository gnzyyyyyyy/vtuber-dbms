import React, { useEffect, useState } from "react";
import {
  fetchTalentEvents,
  createTalentEvent,
  updateTalentEvent,
  deleteTalentEvent,
} from "../../../../services/talentEventService";

import { fetchTalents } from "../../../../services/talentServices";
import { fetchEvents } from "../../../../services/eventService";

import "./BodyTalentEvent.css";

const BodyTalentEvent = () => {
  const [talentEvents, setTalentEvents] = useState([]);
  const [talents, setTalents] = useState([]);
  const [events, setEvents] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");


  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    talent_id: "",
    event_id: "",
    attendance_date: "",
    role: "",
  });

  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    setTalentEvents(await fetchTalentEvents());
    setTalents(await fetchTalents());
    setEvents(await fetchEvents());
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAdd = async () => {
    try {
      await createTalentEvent(formData);
      await loadAll();
      closeForm();
      setErrorMsg("");
    } catch (err) {
      setErrorMsg(err.response?.data?.error || "Add failed");
    }
  };

  const handleEdit = (row) => {
    setFormData({
      ...row,
      attendance_date: row.attendance_date?.slice(0, 10),
    });
    setIsEditing(true);
    setShowForm(true);
  };

  const handleUpdate = async () => {
    await updateTalentEvent(formData);
    await loadAll();
    closeForm();
  };

  const handleDelete = async (talent_id, event_id) => {
    await deleteTalentEvent(talent_id, event_id);
    await loadAll();
  };

  const closeForm = () => {
    setShowForm(false);
    setIsEditing(false);
    setFormData({
      talent_id: "",
      event_id: "",
      attendance_date: "",
      role: "",
    });
  };

  return (
    <div className="talents-container">
      <h2 className="talent-title">Talent – Event Assignment</h2>

      <button className="btn add" onClick={() => setShowForm(true)}>
        Assign Talent to Event
      </button>

      <table className="talent-table">
        <thead>
          <tr>
            <th>Talent</th>
            <th>Event</th>
            <th>Attendance Date</th>
            <th>Role</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {talentEvents.map((te) => (
            <tr key={`${te.talent_id}-${te.event_id}`}>
              <td>{te.talent_id}</td>
              <td>{te.event_id}</td>
              <td>{te.attendance_date}</td>
              <td>{te.role}</td>
              <td>
                <button className="edit-btn" onClick={() => handleEdit(te)}>
                  Edit
                </button>
                <button
                  className="remove-btn"
                  onClick={() =>
                    handleDelete(te.talent_id, te.event_id)
                  }
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>{isEditing ? "Edit Assignment" : "Add Assignment"}</h3>

            <input
              type="text"
              name="talent_id"
              placeholder="Talent ID"
              value={formData.talent_id}
              onChange={handleChange} 
            />

            <select name="event_id" value={formData.event_id} onChange={handleChange}>
              <option value="">-- Select Event --</option>
              {events.map((e) => (
                <option key={e.event_id} value={e.event_id}>
                  {e.event_name}
                </option>
              ))}
            </select>

            <input
              type="date"
              name="attendance_date"
              value={formData.attendance_date}
              onChange={handleChange}
            />

            <input
              type="text"
              name="role"
              placeholder="Role"
              value={formData.role}
              onChange={handleChange}
            />

            <div className="modal-actions">
              <button className="btn add" onClick={isEditing ? handleUpdate : handleAdd}>
                {isEditing ? "Update" : "Add"}
              </button>
              <button className="btn back" onClick={closeForm}>
                Back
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

export default BodyTalentEvent;
