import React, { useState, useEffect } from "react";
import {
  fetchEvents,
  createEvent,
  updateEvent,
  deleteEvent,
} from "../../../../services/eventService";
import "./BodyEvent.css";

const BodyEvent = () => {
  const [events, setEvents] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editEventId, setEditEventId] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [eventToRemove, setEventToRemove] = useState(null);

  const [newEvent, setNewEvent] = useState({
    event_name: "",
    event_date: "",
    location: "",
    description: "",
    organizer: "",
  });

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      let data = await fetchEvents();
      data = data.map(e => ({
        ...e,
        event_date: e.event_date ? e.event_date.split("T")[0] : ""
      }));
      setEvents(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewEvent({ ...newEvent, [name]: value });
  };

  const handleAddEvent = async () => {
    try {
      await createEvent(newEvent);
      await loadEvents();
      closeForm();
    } catch (err) {
      console.error("Add failed:", err);
    }
  };

  const handleEdit = (id) => {
    const e = events.find(x => x.event_id === id);
    setNewEvent(e);
    setEditEventId(id);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleUpdateEvent = async () => {
    try {
      await updateEvent(editEventId, newEvent);
      await loadEvents();
      closeForm();
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  const handleRemove = (id) => {
    setEventToRemove(id);
    setShowConfirm(true);
  };

  const confirmRemove = async () => {
    try {
      await deleteEvent(eventToRemove);
      await loadEvents();
    } catch (err) {
      console.error("Delete failed:", err);
    }
    setShowConfirm(false);
  };

  const closeForm = () => {
    setShowForm(false);
    setIsEditing(false);
    setEditEventId(null);
    setNewEvent({
      event_name: "",
      event_date: "",
      location: "",
      description: "",
      organizer: "",
    });
  };

  return (
    <div className="talents-container">
      <h2 className="talent-title">Events Information</h2>

      <div className="top-controls">
        <div className="button-group">
          <button className="btn add" onClick={() => setShowForm(true)}>
            Add Event
          </button>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="talent-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Date</th>
              <th>Location</th>
              <th>Organizer</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {events.map(e => (
              <tr key={e.event_id}>
                <td>{e.event_id}</td>
                <td>{e.event_name}</td>
                <td>{e.event_date}</td>
                <td>{e.location}</td>
                <td>{e.organizer}</td>
                <td>{e.description}</td>
                <td>
                  <button className="edit-btn" onClick={() => handleEdit(e.event_id)}>
                    Edit
                  </button>
                  <button className="remove-btn" onClick={() => handleRemove(e.event_id)}>
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>{isEditing ? "Edit Event" : "Add Event"}</h3>

            {[
              { name: "event_name", type: "text" },
              { name: "event_date", type: "date" },
              { name: "location", type: "text" },
              { name: "organizer", type: "text" },
              { name: "description", type: "text" },
            ].map(({ name, type }) => (
              <div className="form-group" key={name}>
                <label>{name.replace("_", " ").toUpperCase()}:</label>
                <input
                  type={type}
                  name={name}
                  value={newEvent[name] || ""}
                  onChange={handleChange}
                />
              </div>
            ))}

            <div className="modal-actions">
              <button className="btn add" onClick={isEditing ? handleUpdateEvent : handleAddEvent}>
                {isEditing ? "Update" : "Add"}
              </button>
              <button className="btn back" onClick={closeForm}>
                Back
              </button>
            </div>
          </div>
        </div>
      )}

      {showConfirm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Confirm Delete</h3>
            <p>Remove this event?</p>
            <div className="modal-actions">
              <button className="remove-btn" onClick={confirmRemove}>Yes</button>
              <button className="back-btn" onClick={() => setShowConfirm(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BodyEvent;
