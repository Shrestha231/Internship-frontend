import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { FaHome, FaClipboardList, FaUser } from "react-icons/fa";

export default function StudentLayout() {
  const [isOpen, setIsOpen] = useState(true);

  const links = [
    { path: "/student/dashboard", label: "Dashboard", icon: <FaHome /> },
    { path: "/student/applications", label: "My Applications", icon: <FaClipboardList /> },
    { path: "/student/profile/view", label: "My Profile", icon: <FaUser /> }
  ];

  return (
    <div className="flex">
      <Sidebar links={links} isOpen={isOpen} />

      <div className="flex-1">
        <Navbar
          title="Student Panel"
          onToggle={() => setIsOpen(!isOpen)}
        />
        <Outlet />
      </div>
    </div>
  );
}
