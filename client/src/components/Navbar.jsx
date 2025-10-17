import React, { useState, useContext } from 'react';
import logo from '../assets/logo.png';
import { useNavigate, Link } from 'react-router-dom';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { AuthContext } from '../context/AuthContext.jsx';
import userprofile from '../assets/userprofile.png'


const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

 const handleImgClick = () => {
  if (user) {
    navigate('/userHome'); // when logged in
  } else {
    navigate('/'); // when not logged in
  }
};
 const capitalizeWords = (str) => {
    if (!str) return '';
    return str
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  return (
   <nav className="sticky top-0 left-0 w-full z-50 bg-gray-900 shadow-md flex items-center justify-between px-6 py-3">

      {/* Logo */}
      <div
        className="flex items-center flex-col cursor-pointer"
        onClick={handleImgClick}
      >
        <img src={logo} alt="Application Logo " className="h-12 w-12 rounded-full" />
        <p className="text-white">Fee Portal</p>
      </div>

      {!user ? (
        <ul className="flex items-center justify-between gap-8">
          <li>
            <Link
              to="/adminlogin"
              className="text-white no-underline hover:underline"
            >
              Manage Students
            </Link>
          </li>
          <li>
            <Link
              to="/login"
              className="text-white no-underline hover:underline"
            >
              Login
            </Link>
          </li>
        </ul>
      ) : (
        <div className="relative">
          {/* Profile button */}
          <div className="flex items-center cursor-pointer" onClick={() => setShowDropdown(!showDropdown)}>
            {/* Profile image outside background */}
            <img
              src={userprofile} // replace with user.profilePic if available
              alt="userIcon"
              className="h-8 w-8 rounded-full border-2 border-gray-300"
            />
            {/* Name + arrow background */}
            <div className="flex items-center px-4 py-1 bg-gray-300 rounded-r-md ml-[-4px]">
              <span className="text-gray-800 font-medium">{capitalizeWords(user.name)}</span>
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
                  src={userprofile} // replace with user.profilePic
                  alt="user"
                  className="h-16 w-16 rounded-full object-cover mb-2"
                />
                <p className="font-semibold text-gray-800">{capitalizeWords(user.name)}</p>
                <p className="text-sm text-gray-500">Contact No. : {user.contact}</p>
              </div>
              <div className="flex flex-col gap-2 p-4">
              <Link to='/dashboard' className="flex flex-col ">  <button
                  onClick={() => setShowDropdown(false)}
                  className="text-center  bg-gray-900/50 text-white px-4 py-1 rounded hover:bg-gray-600"
                >
                  Dashboard
                </button></Link>
                <button
                 onClick={() => {
    logout();
    navigate('/login'); // navigate after logout
  }}
                  className="text-sm text-gray-600 hover:underline mt-2 text-right"
                >
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
