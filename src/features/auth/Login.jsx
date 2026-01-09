import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser } from "./authSlice";
import api from "../../services/api";
import PublicNavbar from "../../components/PublicNavbar";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await dispatch(loginUser(form));
    const role = res.payload.role;

    // ADMIN FLOW
    if (role === "admin") {
      navigate("/admin/dashboard");
      return;
    }

    // STUDENT FLOW
    try {
      await api.get("/students/profile");
      // profile exists
      navigate("/student/dashboard");
    } catch {
      // profile does not exist
      navigate("/student/profile");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
    
        
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-80"
      >
              <img
            src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg"
            alt="India Emblem"
            className="w-14 mx-auto mb-4"
          />
          <h2 className="text-2xl font-bold text-gray-800 mb-1">
            Welcome Back
          </h2>
          <p className="text-gray-500 mb-6">
            Login to continue to Internship
          </p>

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full mb-3 p-2 border rounded"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full mb-3 p-2 border rounded"
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Login
        </button>

        {/* ✅ REGISTER LINK — THIS STAYS */}
        <p className="text-sm text-center mt-3">
          Don’t have an account?{" "}
          <span
            className="text-blue-600 cursor-pointer"
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>
      </form>
    </div>
  );
}
