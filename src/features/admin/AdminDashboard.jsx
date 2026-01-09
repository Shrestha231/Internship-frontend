import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <>
      {/* <Navbar title="Admin Dashboard" /> */}
      <div className="p-6 flex gap-4">
        <button
          onClick={() => navigate("/admin/applications")}
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          View Applications
        </button>

        <button
          onClick={() => navigate("/admin/internships/add")}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Add Internship
        </button>
      </div>
    </>
  );
}
