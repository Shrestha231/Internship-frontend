import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import Navbar from "../../components/Navbar";

export default function ViewProfile() {
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/students/profile")
      .then(res => setProfile(res.data))
      .catch(() => setProfile(null));
  }, []);

  if (!profile) {
    return <p className="p-6">Loading profile...</p>;
  }

  return (
    <>
      {/* <Navbar title="My Profile" /> */}
      <div className="p-6 max-w-xl mx-auto">
        <div className="bg-white shadow rounded p-6">
          <p className="mb-2">
            <strong>Location:</strong> {profile.location}
          </p>

          <p className="mb-2">
            <strong>Skills:</strong> {profile.skills.join(", ")}
          </p>

          <p className="mb-4">
            <strong>Interests:</strong> {profile.interests.join(", ")}
          </p>

          <div className="flex gap-3">
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded"
              onClick={() => alert("Edit feature later")}
            >
              Edit Profile
            </button>

            <button
              onClick={() => navigate("/student/dashboard")}
              className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
            >
              Go Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
