import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export default function PublicNavbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `block py-2 ${
      isActive ? "text-blue-600 font-semibold" : "hover:text-blue-600"
    }`;

  return (
    <nav className="bg-white shadow px-6 py-4">
      {/* Top Bar */}
      <div className="flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-xl font-bold text-blue-600">
          Intern Mitra
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center">
          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>

          <button
            onClick={() => navigate("/login")}
            className="px-4 py-1 border border-blue-600 text-blue-600 rounded hover:bg-blue-600 hover:text-white"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/register")}
            className="px-4 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Register
          </button>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden mt-4 flex flex-col gap-3">
          <NavLink
            to="/"
            className={linkClass}
            onClick={() => setOpen(false)}
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={linkClass}
            onClick={() => setOpen(false)}
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            className={linkClass}
            onClick={() => setOpen(false)}
          >
            Contact
          </NavLink>

          <button
            onClick={() => {
              navigate("/login");
              setOpen(false);
            }}
            className="w-full border border-blue-600 text-blue-600 py-2 rounded hover:bg-blue-600 hover:text-white"
          >
            Login
          </button>

          <button
            onClick={() => {
              navigate("/register");
              setOpen(false);
            }}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Register
          </button>
        </div>
      )}
    </nav>
  );
}
