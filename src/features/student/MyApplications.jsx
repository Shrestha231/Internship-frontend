import { useEffect, useState } from "react";
import { getMyApplications } from "../../services/applicationApi";
import Navbar from "../../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getMyApplications()
      .then((res) => setApplications(res.data))
      .catch(() => setApplications([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      {/* <Navbar title="My Applications" /> */}

      <div className="p-6 max-w-4xl mx-auto">
        <button
          onClick={() => navigate("/student/dashboard")}
          className="mb-4 bg-gray-600 text-white px-4 py-2 rounded"
        >
          ← Back to Dashboard
        </button>

        {loading && <p>Loading applications...</p>}

        {!loading && applications.length === 0 && (
          <p>You have not applied to any internships yet.</p>
        )}

        <div className="grid gap-4">
          {applications.map((app) => (
            <div
              key={app._id}
              className="border rounded p-4 shadow bg-white"
            >
              <h2 className="text-lg font-semibold">
                {app.internshipId.title}
              </h2>

              <p className="text-sm text-gray-600">
                Company: {app.internshipId.company}
              </p>

              <p className="text-sm">
                Location: {app.internshipId.location}
              </p>

              <p className="mt-2">
                <strong>Status:</strong>{" "}
                <span
                  className={
                    app.status === "Approved"
                      ? "text-green-600"
                      : app.status === "Rejected"
                      ? "text-red-600"
                      : "text-yellow-600"
                  }
                >
                  {app.status}
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
