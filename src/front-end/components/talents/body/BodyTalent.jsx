import React, { useState, useEffect } from "react";
import { fetchTalents, createTalent, updateTalent, deleteTalent } from "../../../../services/talentServices";

import "./BodyTalent.css";

const BodyTalent = () => {
  const [talents, setTalents] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");


  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editTalentId, setEditTalentId] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [talentToRemove, setTalentToRemove] = useState(null);

  const [newTalent, setNewTalent] = useState({
    talent_real_name: "",
    talent_stage_name: "",
    generation: "",
    debut_date: "",
    status: "Active",
    manager_id: "",
    youtube_channel: "",
  });

  useEffect(() => {
    loadTalents();
  }, []);

  const loadTalents = async () => {
  try {
    let data = await fetchTalents();

    // Convert all debut_date values to YYYY-MM-DD
    data = data.map(t => ({
      ...t,
      debut_date: t.debut_date ? t.debut_date.split("T")[0] : ""
    }));

    setTalents(data);
  } catch (err) {
    console.error(err);
  }
};


  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewTalent({ ...newTalent, [name]: value });
  };

  const handleAddTalent = async () => {
    try {
      await createTalent(newTalent);
      await loadTalents();
      closeForm();
      setErrorMsg("");
    } catch (err) {
      setErrorMsg(err.response?.data?.error || "Add failed");
    }
  };

  const handleEdit = (id) => {
    const t = talents.find((x) => x.talent_id === id);
    setNewTalent(t);
    setEditTalentId(id);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleUpdateTalent = async () => {
    try {
      await updateTalent(editTalentId, newTalent);
      await loadTalents();
      closeForm();
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  const handleRemove = (id) => {
    setTalentToRemove(id);
    setShowConfirm(true);
  };

  const confirmRemove = async () => {
    try {
      await deleteTalent(talentToRemove);
      await loadTalents();
    } catch (err) {
      console.error("Delete failed:", err);
    }
    setShowConfirm(false);
  };

  const closeForm = () => {
    setShowForm(false);
    setIsEditing(false);
    setEditTalentId(null);
    setNewTalent({
      talent_real_name: "",
      talent_stage_name: "",
      generation: "",
      debut_date: "",
      status: "Active",
      manager_id: "",
      youtube_channel: "",
    });
  };

  return (
    <div className="talents-container">

      {/* Title */}
      <h2 className="talent-title">Talents Information</h2>

      {/* Buttons + Search */}
      <div className="top-controls">
        <div className="button-group">
          <button className="btn add" onClick={() => setShowForm(true)}>
            Add Talent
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
              <th>Real Name</th>
              <th>Stage Name</th>
              <th>Generation</th>
              <th>Debut Date</th>
              <th>Status</th>
              <th>Manager ID</th>
              <th>YouTube</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {talents.map((t) => (
              <tr key={t.talent_id}>
                <td>{t.talent_id}</td>
                <td>{t.talent_real_name}</td>
                <td>{t.talent_stage_name}</td>
                <td>{t.generation}</td>
                <td>{t.debut_date}</td>
                <td>{t.status}</td>
                <td>{t.manager_id}</td>
                <td>{t.youtube_channel}</td>
                <td>
                  <button className="edit-btn" onClick={() => handleEdit(t.talent_id)}>
                    Edit
                  </button>

                  <button className="remove-btn" onClick={() => handleRemove(t.talent_id)}>
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {/* Add/Edit Modal */}
      {showForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>{isEditing ? "Edit Talent" : "Add Talent"}</h3>

            {[
                { name: "talent_real_name", type: "text" },
                { name: "talent_stage_name", type: "text" },
                { name: "generation", type: "text" },
                { name: "debut_date", type: "date" },  // <–– FIXED
                { name: "status", type: "text" },
                { name: "manager_id", type: "number" },
                { name: "youtube_channel", type: "text" },
                ].map(({ name, type }) => (
                <div className="form-group" key={name}>
                    <label>{name.replace(/_/g, " ").toUpperCase()}:</label>

                    <input
                    type={type}
                    name={name}
                    value={newTalent[name] || ""}
                    onChange={handleChange}
                    />
                </div>
                ))}


            <div className="modal-actions">
              <button
                className="btn add"
                onClick={isEditing ? handleUpdateTalent : handleAddTalent}
              >
                {isEditing ? "Update" : "Add"}
              </button>

              <button className="btn back" onClick={closeForm}>
                Back
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {showConfirm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Confirm Delete</h3>
            <p>Remove this talent?</p>

            <div className="modal-actions">
              <button className="remove-btn" onClick={confirmRemove}>Yes</button>
              <button className="back-btn" onClick={() => setShowConfirm(false)}>Cancel</button>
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

export default BodyTalent;
