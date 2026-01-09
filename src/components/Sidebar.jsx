import { NavLink } from "react-router-dom";

export default function Sidebar({ links, isOpen }) {
  return (
    <div
      className={`bg-gray-900 text-white h-screen transition-all duration-300
        ${isOpen ? "w-64" : "w-16"}
      `}
    >
      <h2
        className={`text-xl font-bold mb-6 text-center transition-opacity
          ${isOpen ? "opacity-100" : "opacity-0"}
        `}
      >
        PMIS
      </h2>

      <nav className="flex flex-col gap-2 px-2">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded transition
              ${isActive ? "bg-blue-600" : "hover:bg-gray-700"}`
            }
          >
            <span className="text-lg">{link.icon}</span>

            {isOpen && <span>{link.label}</span>}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
