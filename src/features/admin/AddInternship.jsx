import { useState } from "react";
import { createInternship } from "../../services/applicationApi";
import Navbar from "../../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function AddInternship() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    requiredSkills: "",
    stipend: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      title: form.title,
      company: form.company,
      location: form.location,
      stipend: Number(form.stipend),
      requiredSkills: form.requiredSkills
        .split(",")
        .map((s) => s.trim())
    };

    try {
      await createInternship(payload);
      alert("Internship added successfully");
      navigate("/admin/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add internship");
    }
  };

  return (
    <>
      {/* <Navbar title="Add Internship" /> */}
      <div className="p-6 max-w-xl mx-auto">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow rounded p-6"
        >
          <input
            name="title"
            placeholder="Internship Title"
            className="w-full mb-3 p-2 border rounded"
            onChange={handleChange}
            required
          />

          <input
            name="company"
            placeholder="Company Name"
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

          <input
            name="requiredSkills"
            placeholder="Required Skills (React, Node)"
            className="w-full mb-3 p-2 border rounded"
            onChange={handleChange}
            required
          />

          <input
            name="stipend"
            type="number"
            placeholder="Stipend"
            className="w-full mb-4 p-2 border rounded"
            onChange={handleChange}
            required
          />

          <button className="w-full bg-blue-600 text-white p-2 rounded">
            Add Internship
          </button>
        </form>
      </div>
    </>
  );
}
