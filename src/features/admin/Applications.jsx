import { useEffect, useState } from "react";
import {
  getAllApplications,
  updateApplicationStatus
} from "../../services/applicationApi";
import Navbar from "../../components/Navbar";

export default function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApplications = () => {
    getAllApplications()
      .then((res) => setApplications(res.data))
      .catch(() => setApplications([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleStatusChange = async (id, status) => {
    await updateApplicationStatus(id, status);
    fetchApplications(); // refresh list
  };

  return (
    <>
      {/* <Navbar title="Admin – Applications" /> */}

      <div className="p-6 max-w-6xl mx-auto">
        {loading && <p>Loading applications...</p>}

        {!loading && applications.length === 0 && (
          <p>No applications found.</p>
        )}

        <div className="grid gap-4">
          {applications.map((app) => (
            <div
              key={app._id}
              className="border rounded p-4 shadow bg-white"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="font-semibold">
                    {app.internshipId.title}
                  </h2>
                  <p className="text-sm text-gray-600">
                    {app.internshipId.company}
                  </p>

                  <p className="text-sm mt-1">
                    <strong>Student:</strong>{" "}
                    {app.studentId.userId.name} (
                    {app.studentId.userId.email})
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

                {app.status === "Applied" && (
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        handleStatusChange(app._id, "Approved")
                      }
                      className="bg-green-600 text-white px-3 py-1 rounded"
                    >
                      Approve
                    </button>

                    <button
                      onClick={() =>
                        handleStatusChange(app._id, "Rejected")
                      }
                      className="bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
