import React, { useState, useEffect } from "react";
import { FaUser, FaUsers, FaPlus, FaCog, FaChevronDown, FaChevronUp, FaSignOutAlt } from "react-icons/fa";
import logo from "../assets/logo.png";
import DashboardContent from "./DashboardContent";
import ManageStudents from "./ManageStudents";
import AddStudent from "./AddStudent";
import { useNavigate } from "react-router-dom";
import userprofile from '../assets/userprofile.png';

const AdminDashboard = () => {
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [accountDropdown, setAccountDropdown] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 1024);
  const navigate = useNavigate();

  useEffect(() => {
    const storedCredentials = localStorage.getItem('credentials');
    if (!storedCredentials) {
      navigate('/adminlogin');
    }
  }, [navigate]);

  const toggleAccountDropdown = () => setAccountDropdown(!accountDropdown);

  const toggleSidebar = () => {
    if (window.innerWidth >= 1024) {
      setSidebarOpen(!sidebarOpen);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('credentials');
    setActiveMenu("logout");
    setAccountDropdown(false);
    navigate('/adminlogin');
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const renderMenuItem = (menuKey, Icon, label) => (
    <li
      onClick={() => setActiveMenu(menuKey)}
      className={`cursor-pointer flex items-center gap-2 p-3 rounded-lg mx-2 transition-colors duration-200 text-gray-100
        ${sidebarOpen ? 'hover:bg-gray-700' : 'hover:bg-gray-700 justify-center'}
        ${activeMenu === menuKey ? "bg-gray-700 text-amber-600" : ""}
      `}
    >
      <Icon className="text-xl" />
      {sidebarOpen && label}
    </li>
  );

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div
        className={`bg-gray-800 text-white min-h-screen z-10 shadow-xl 
        ${sidebarOpen ? "w-64" : "w-20"} 
        transition-all duration-300 hidden lg:block`} 
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <img src={logo} alt="Admin Logo" className="w-10 h-10 rounded-full border-2 border-amber-600" />
              <span className="font-bold text-xl text-amber-600">Admin</span>
            </div>
          )}
          <button onClick={toggleSidebar} className="text-gray-400 text-xl p-1 rounded hover:bg-gray-700">
            {sidebarOpen ? "←" : "→"}
          </button>
        </div>

        <ul className="mt-6 space-y-2">
          {renderMenuItem("dashboard", FaUser, "My Dashboard")}
          {renderMenuItem("manageStudents", FaUsers, "Manage Students")}
          {renderMenuItem("addStudent", FaPlus, "Add Students")}

          {/* Account Dropdown */}
          <li className="cursor-pointer mx-2">
            <div
              onClick={toggleAccountDropdown}
              className={`flex items-center justify-between gap-2 p-3 rounded-lg transition-colors duration-200 text-gray-100
                ${sidebarOpen ? 'hover:bg-gray-700' : 'hover:bg-gray-700 justify-center'}
                ${activeMenu === "logout" ? "bg-gray-700 text-amber-600" : ""}
              `}
            >
              <div className={`flex items-center gap-2 ${sidebarOpen ? '' : 'justify-center w-full'}`}>
                <FaCog className="text-xl" />
                {sidebarOpen && "Account"}
              </div>
              {sidebarOpen && (accountDropdown ? <FaChevronUp /> : <FaChevronDown />)}
            </div>
            
            {accountDropdown && (
              <ul className={`mt-1 space-y-1 ${sidebarOpen ? 'ml-6' : 'ml-0'}`}>
                <button
                  onClick={handleLogout}
                  className={`flex items-center gap-2 w-full px-4 py-2 text-sm text-white hover:bg-gray-700 hover:rounded-lg ${sidebarOpen ? "" : "justify-center"}`}
                >
                  <FaSignOutAlt />
                  {sidebarOpen && "Logout"}
                </button>
              </ul>
            )}
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 bg-gray-100">
        {/* Mobile / Tablet Header */}
        <header className="mb-6 pb-4 border-b border-gray-300 lg:hidden">
          <div className="flex items-center gap-2 justify-center">
            <img src={userprofile} alt="Admin Logo" className="w-10 h-10 rounded-full border-2 border-amber-600" />
            <span className="font-bold text-xl text-gray-800">Admin</span>
          </div>

          <nav className="mt-4">
            <ul className="flex justify-around bg-white p-2 rounded-lg shadow relative">
              <li className={`p-1 ${activeMenu === 'dashboard' ? 'text-amber-600 font-bold' : 'text-gray-600'}`} onClick={() => setActiveMenu('dashboard')}>
                <FaUser className="text-2xl mx-auto" />
                <span className="text-xs block text-center">Dash</span>
              </li>
              <li className={`p-1 ${activeMenu === 'manageStudents' ? 'text-amber-600 font-bold' : 'text-gray-600'}`} onClick={() => setActiveMenu('manageStudents')}>
                <FaUsers className="text-2xl mx-auto" />
                <span className="text-xs block text-center">Manage</span>
              </li>
              <li className={`p-1 ${activeMenu === 'addStudent' ? 'text-amber-600 font-bold' : 'text-gray-600'}`} onClick={() => setActiveMenu('addStudent')}>
                <FaPlus className="text-2xl mx-auto" />
                <span className="text-xs block text-center">Add</span>
              </li>
              <li className={`p-1 relative`}>
                <FaCog className="text-2xl mx-auto cursor-pointer" onClick={toggleAccountDropdown} />
                <span className="text-xs block text-center">Account</span>
                {accountDropdown && (
                  <div className="absolute right-0 mt-2 w-44 bg-white rounded-md shadow-lg py-1 z-20 border border-gray-200">
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <FaSignOutAlt className="text-amber-600" /> Logout
                    </button>
                  </div>
                )}
              </li>
            </ul>
          </nav>
        </header>

        {/* Dynamic Content */}
        {activeMenu === "dashboard" && <DashboardContent />}
        {activeMenu === "manageStudents" && <ManageStudents />}
        {activeMenu === "addStudent" && <AddStudent />}
        {activeMenu === "logout" && <h1 className="text-2xl font-bold text-gray-800">Logout Page 🚪</h1>}
      </div>
    </div>
  );
};

export default AdminDashboard;
