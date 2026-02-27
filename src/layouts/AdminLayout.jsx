import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { FaHome, FaClipboardCheck, FaPlusCircle } from "react-icons/fa";
import { FaBriefcase } from "react-icons/fa";
export default function AdminLayout() {
  const [isOpen, setIsOpen] = useState(true);

  const links = [
  { path: "/admin/dashboard", label: "Dashboard", icon: <FaHome /> },
  { path: "/admin/applications", label: "Applications", icon: <FaClipboardCheck /> },
  { path: "/admin/internships", label: "My Internships", icon: <FaBriefcase /> },
  { path: "/admin/internships/add", label: "Add Internship", icon: <FaPlusCircle /> }
];

  return (
    <div className="flex">
      <Sidebar links={links} isOpen={isOpen} />

      <div className="flex-1">
        <Navbar
          title="Admin Panel"
          onToggle={() => setIsOpen(!isOpen)}
        />
        <Outlet />
      </div>
    </div>
  );
}
