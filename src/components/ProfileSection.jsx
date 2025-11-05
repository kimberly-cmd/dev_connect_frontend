import React, { useState } from "react";

const ProfileSection = () => {
  const [profile, setProfile] = useState({
    name: "John Developer",
    skills: "JavaScript, React, Node.js, Python",
    experience: "5 years",
    location: "San Francisco, CA",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setProfile((prev) => ({ ...prev, [id]: value }));
  };

  const handleSave = () => {
    alert("Profile changes saved successfully!");
  };

  return (
    <section className="profile-section">
      <h2 className="section-title">My Profile</h2>
      <p className="section-subtitle">
        Here is your profile. And your pending projects as well
      </p>

      <div className="divider"></div>

      <h3 className="section-title">EDIT YOUR PROFILE</h3>

      <form className="profile-form" onSubmit={(e) => e.preventDefault()}>
        {["name", "skills", "experience", "location"].map((field) => (
          <div key={field} className="form-group">
            <label htmlFor={field}>
              {field.charAt(0).toUpperCase() + field.slice(1)}
            </label>
            <input
              type="text"
              id={field}
              value={profile[field]}
              onChange={handleChange}
            />
          </div>
        ))}
        <button type="button" className="save-btn" onClick={handleSave}>
          Save Changes
        </button>
      </form>
    </section>
  );
};

export default ProfileSection;
