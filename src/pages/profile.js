import React, { useState } from 'react';
import profileData from '../data/profile';
import myImage from "../assets/profileicon.png";

function Profile() {
  const [profile, setProfile] = useState(profileData);
  const [editMode, setEditMode] = useState(false);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setEditMode(false);
    alert('Profile updated (demo only)');
  };

  return (
    <div className="d-flex justify-content-center">
      <div className="card shadow-lg p-4" style={{ maxWidth: "700px", width: "100%" }}>

        {/* Profile Header */}
        <div className="text-center mb-4">
          <img
            src={myImage}
            alt="Profile"
            className="rounded-circle mb-3 border border-3 border-primary"
            style={{ width: "120px", height: "120px", objectFit: "cover" }}
          />

          <h3>{profile.name}</h3>
          <p className="text-muted">{profile.company}</p>
          {!editMode && (
            <button className="btn btn-outline-primary btn-sm" onClick={() => setEditMode(true)}>
              Edit Profile
            </button>
          )}
        </div>

        <hr />

        {/* Editable Form */}
        <div>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Full Name</label>
              <input
                name="name"
                value={profile.name}
                onChange={handleChange}
                className="form-control"
                disabled={!editMode}
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Email</label>
              <input
                name="email"
                value={profile.email}
                onChange={handleChange}
                className="form-control"
                disabled={!editMode}
              />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Phone</label>
              <input
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                className="form-control"
                disabled={!editMode}
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Company</label>
              <input
                name="company"
                value={profile.company}
                onChange={handleChange}
                className="form-control"
                disabled={!editMode}
              />
            </div>
          </div>

          {/* Save/Cancel Buttons */}
          {editMode && (
            <div className="d-flex justify-content-end">
              <button className="btn btn-secondary me-2" onClick={() => setEditMode(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>Save</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
