import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRecommendations } from "../internships/internshipSlice";
import { getMyApplications } from "../../services/applicationApi";
import { applyInternship } from "../../services/applicationApi";
import Navbar from "../../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function StudentDashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { recommendations, loading } = useSelector(
    (state) => state.internships
  );

  const [appliedIds, setAppliedIds] = useState(new Set());

  useEffect(() => {
    dispatch(fetchRecommendations());

    // fetch applied internships
    getMyApplications().then((res) => {
      const ids = new Set(
        res.data.map((app) => app.internshipId._id)
      );
      setAppliedIds(ids);
    });
  }, [dispatch]);

  const handleApply = async (internshipId) => {
    try {
      await applyInternship(internshipId);

      // update UI immediately
      setAppliedIds((prev) => new Set(prev).add(internshipId));

      alert("Internship applied successfully");
    } catch (err) {
      alert(
        err.response?.data?.message || "Already applied"
      );
    }
  };

  return (
    <>
      {/* <Navbar title="Student Dashboard" /> */}

      <div className="p-6">
        <div className="flex gap-3 mb-4">
          <button
            onClick={() => navigate("/student/profile/view")}
            className="bg-gray-600 text-white px-4 py-2 rounded"
          >
            View Profile
          </button>

          <button
            onClick={() => navigate("/student/applications")}
            className="bg-indigo-600 text-white px-4 py-2 rounded"
          >
            My Applications
          </button>
        </div>

        <h1 className="text-2xl font-bold mb-4">
          Recommended Internships
        </h1>

        {loading && <p>Loading recommendations...</p>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendations.map((item) => {
            const alreadyApplied = appliedIds.has(item._id);

            return (
              <div
                key={item._id}
                className="border rounded p-4 shadow bg-white"
              >
                <h2 className="text-lg font-semibold">
                  {item.title}
                </h2>

                <p className="text-sm text-gray-600">
                  Company: {item.company}
                </p>

                <p className="text-sm">
                  Location: {item.location}
                </p>

                <p className="text-sm mt-2">
                  <strong>Matched Skills:</strong>{" "}
                  {item.matchedSkills.join(", ")}
                </p>

                <p className="mt-2 text-green-600 font-semibold">
                  Match Score: {item.matchScore}
                </p>

                <button
                  disabled={alreadyApplied}
                  onClick={() => handleApply(item._id)}
                  className={`mt-3 px-4 py-1 rounded text-white ${
                    alreadyApplied
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700"
                  }`}
                >
                  {alreadyApplied ? "Applied" : "Apply"}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
