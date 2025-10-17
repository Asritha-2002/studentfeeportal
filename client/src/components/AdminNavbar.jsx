import React, { useState } from 'react';
import logo from '../assets/logo.png';
import { Link, useNavigate } from 'react-router-dom';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import userprofile from '../assets/userprofile.png'

const AdminNavbar = () => {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  // 👤 Static user data (example)
  const user = {
    name: 'Admin',
    email: 'Admin',
    // replace with actual image if available
  };
const handleLogout = () => {
  // Remove credentials from localStorage
  localStorage.removeItem('credentials');

  // Close dropdown if open
  setShowDropdown(false);

  // Navigate to login page
  navigate('/adminlogin');
};


  return (
    <nav className="sticky top-0 left-0 w-full z-50 bg-gray-900 shadow-md flex items-center justify-between px-6 py-3">
      {/* Logo */}
      <div
        className="flex items-center flex-col cursor-pointer"
        onClick={() => navigate('/admin')}
      >
        <img
          src={logo}
          alt="Application Logo"
          className="h-12 w-12 rounded-full"
        />
        <p className="text-white">Fee Portal</p>
      </div>

      {/* Logged-in user layout */}
      <div className="relative">
        {/* Profile button */}
        <div
          className="flex items-center cursor-pointer"
          onClick={() => setShowDropdown(!showDropdown)}
        >
          <img
            src={userprofile}
            alt="userIcon"
            className="h-8 w-8 rounded-full border-2 border-gray-300"
          />
          <div className="flex items-center px-4 py-1 bg-gray-300 rounded-r-md ml-[-4px]">
            <span className="text-gray-800 font-medium">{user.name}</span>
            {showDropdown ? (
              <FaChevronUp className="ml-2" />
            ) : (
              <FaChevronDown className="ml-2" />
            )}
          </div>
        </div>

        {/* Dropdown */}
        {showDropdown && (
          <div className="absolute right-0 mt-2 w-60 bg-white rounded-lg shadow-lg z-50">
            <div className="flex flex-col items-center py-4 border-b border-gray-200">
              <img
                src={userprofile}
                alt="user"
                className="h-16 w-16 rounded-full object-cover mb-2"
              />
              <p className="font-semibold text-gray-800">{user.name}</p>
              <p className="text-sm text-gray-500">Active: {user.email}</p>
            </div>
            <div className="flex flex-col gap-2 p-4">
              <Link to="/admin/admindashboard" className="flex flex-col">
                <button
                  onClick={() => setShowDropdown(false)}
                  className="text-center bg-gray-900/50 text-white px-4 py-1 rounded hover:bg-gray-600"
                >
                  Dashboard
                </button>
              </Link>
              <button
                onClick={handleLogout}
                className="text-sm text-gray-600 hover:underline mt-2 text-right"
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default AdminNavbar;
