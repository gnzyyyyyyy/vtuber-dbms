import React, { useState, useEffect } from "react";
import { fetchStaffs, createStaff, updateStaff, deleteStaff } from "../../../../services/staffServices";

import "./BodyStaff.css";

const BodyTalent = () => {
  const [staffs, setStaffs] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editStaffId, setEditStaffId] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [staffToRemove, setStaffToRemove] = useState(null);

  const [newStaff, setNewStaff] = useState({
    manager_real_name: "",
    manager_stage_name: "",
    department: "",
    contact_info: "",
  });

  useEffect(() => {
    loadStaffs();
  }, []);

  const loadStaffs = async () => {
    try {
      let data = await fetchStaffs();
      setStaffs(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewStaff({ ...newStaff, [name]: value });
  };

  const handleAddStaff = async () => {
    try {
      await createStaff(newStaff);
      await loadStaffs();
      closeForm();
    } catch (err) {
      console.error("Add failed:", err);
    }
  };

  const handleEdit = (id) => {
    const s = staffs.find((s) => s.manager_id === id);
    setNewStaff(s);
    setEditStaffId(id);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleUpdateStaff = async () => {
    try {
      await updateStaff(editStaffId, newStaff);
      await loadStaffs();
      closeForm();
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  const handleRemove = (id) => {
    setStaffToRemove(id);
    setShowConfirm(true);
  };

  const confirmRemove = async () => {
    try {
      await deleteStaff(staffToRemove);
      await loadStaffs();
      setShowConfirm(false);
    } catch (err) {
      console.error("Delete failed:", err);
    }
    setShowConfirm(false);
  };

  const closeForm = () => {
    setShowForm(false);
    setIsEditing(false);
    setEditStaffId(null);
    setNewStaff({
      manager_real_name: "",
      manager_stage_name: "",
      department: "",
      contact_info: "",
    })
  };

  return (
    <div className="talents-container">

      {/* Title */}
      <h2 className="talent-title">Manager Staffs Information</h2>

      {/* Buttons + Search */}
      <div className="top-controls">
        <div className="button-group">
          <button className="btn add" onClick={() => setShowForm(true)}>
            Add Manager Staff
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
              <th>Manager Real Name</th>
              <th>Manager Stage Name</th>
              <th>Department</th>
              <th>Contact Info</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {staffs.map((s) => (
              <tr key={s.manager_id}>
                <td>{s.manager_id}</td>
                <td>{s.manager_real_name}</td>
                <td>{s.manager_stage_name}</td>
                <td>{s.department}</td>
                <td>{s.contact_info}</td>
                <td>
                  <button className="edit-btn" onClick={() => handleEdit(s.manager_id)}>
                    Edit
                  </button>

                  <button className="remove-btn" onClick={() => handleRemove(s.manager_id)}>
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
                { name: "manager_real_name", type: "text" },
                { name: "manager_stage_name", type: "text" },
                { name: "department", type: "text" },
                { name: "contact_info", type: "text" },
                ].map(({ name, type }) => (
                <div className="form-group" key={name}>
                    <label>{name.replace(/_/g, " ").toUpperCase()}:</label>

                    <input
                    type={type}
                    name={name}
                    value={newStaff[name] || ""}
                    onChange={handleChange}
                    />
                </div>
                ))}


            <div className="modal-actions">
              <button
                className="btn add"
                onClick={isEditing ? handleUpdateStaff : handleAddStaff}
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

    </div>
  );
};

export default BodyTalent;
