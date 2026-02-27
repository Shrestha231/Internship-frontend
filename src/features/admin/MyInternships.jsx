import { useEffect, useState } from "react";
import { getAllInternships } from "../../services/applicationApi";
import { useNavigate } from "react-router-dom";

export default function MyInternships() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getAllInternships()
      .then((res) => setInternships(res.data))
      .catch(() => setInternships([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">
          My Internships
        </h1>

        <button
          onClick={() => navigate("/admin/internships/add")}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          + Add Internship
        </button>
      </div>

      {loading && <p>Loading internships...</p>}

      {!loading && internships.length === 0 && (
        <p>No internships created yet.</p>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {internships.map((intern) => (
          <div
            key={intern._id}
            className="border rounded p-4 shadow bg-white"
          >
            <h2 className="text-lg font-semibold">
              {intern.title}
            </h2>

            <p className="text-sm text-gray-600">
              Company: {intern.company}
            </p>

            <p className="text-sm">
              Location: {intern.location}
            </p>

            <p className="text-sm">
              Stipend: ₹{intern.stipend}
            </p>

            <p className="text-sm mt-2">
              <strong>Skills:</strong>{" "}
              {intern.requiredSkills.join(", ")}
            </p>

            {/* Future buttons */}
            {/* <div className="flex gap-2 mt-3">
              <button
                className="px-3 py-1 bg-blue-600 text-white rounded"
                onClick={() =>
                  alert("Edit feature next")
                }
              >
                Edit
              </button>

              <button
                className="px-3 py-1 bg-red-600 text-white rounded"
                onClick={() =>
                  alert("Delete feature next")
                }
              >
                Delete
              </button>
            </div> */}
          </div>
        ))}
      </div> 
    </div>
  );
}