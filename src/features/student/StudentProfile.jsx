import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function StudentProfile() {
  const navigate = useNavigate();

  const [editMode, setEditMode] = useState(true);
  const [profile, setProfile] = useState({
    skills: "",
    interests: "",
    location: ""
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      skills: profile.skills.split(",").map((s) => s.trim()),
      interests: profile.interests.split(",").map((i) => i.trim()),
      location: profile.location
    };

    await api.post("/students/profile", payload);

    setProfile(payload); // store formatted data
    setEditMode(false);  // switch to profile card view
  };

  // 👉 PROFILE CARD VIEW
  if (!editMode) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-6 rounded shadow-md w-96">
          <h2 className="text-2xl font-bold mb-4 text-center">
            Your Profile
          </h2>

          <p className="mb-2">
            <strong>Location:</strong> {profile.location}
          </p>

          <p className="mb-2">
            <strong>Skills:</strong> {profile.skills.join(", ")}
          </p>

          <p className="mb-4">
            <strong>Interests:</strong> {profile.interests.join(", ")}
          </p>

          <button
            onClick={() => navigate("/student/dashboard")}
            className="w-full bg-green-600 text-white p-2 rounded"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // 👉 FORM VIEW
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-96"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">
          Complete Your Profile
        </h2>

        <input
          name="skills"
          placeholder="Skills (React, Node, MongoDB)"
          className="w-full mb-3 p-2 border rounded"
          onChange={handleChange}
          required
        />

        <input
          name="interests"
          placeholder="Interests (Web Dev, AI)"
          className="w-full mb-3 p-2 border rounded"
          onChange={handleChange}
          required
        />

        <input
          name="location"
          placeholder="Location"
          className="w-full mb-3 p-2 border rounded"
          onChange={handleChange}
          required
        />

        <button className="w-full bg-blue-600 text-white p-2 rounded">
          Save Profile
        </button>
      </form>
    </div>
  );
}
