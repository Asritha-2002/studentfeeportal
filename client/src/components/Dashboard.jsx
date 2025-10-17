import React, { useEffect, useState } from 'react'
import userprofile from '../assets/userprofile.png'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const storedUser = localStorage.getItem('user');
  const storedCredentials = localStorage.getItem('credentials');

  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  const data = storedUser ? JSON.parse(storedUser) : null;

  useEffect(() => {
    if (!storedUser || !storedCredentials) {
      navigate('/login');
    }
  }, [navigate, storedUser, storedCredentials]);

  useEffect(() => {
    if (!data) return;

    const getStudent = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/getstudent/${data.student_id}`
        );
        setUserData(response.data);
      } catch (err) {
        console.log(err.message);
      } finally {
        setLoading(false);
      }
    };

    getStudent();
  }, []);

  const capitalizeWords = (str) => {
    if (!str) return '';
    return str
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  if (!data || !storedCredentials) return null;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-700 text-xl">Loading...</p>
      </div>
    );
  }

  if (!userData) {
    return <p className="text-gray-600 text-xl mt-4">No student data available.</p>;
  }

  return (
    <div className="flex flex-col items-center justify-center bg-gray-100 p-6">
      {/* Profile Image */}
      <img
        src={userprofile}
        alt="Profile"
        className="h-40 w-40 rounded-full shadow-lg mb-6 border-4 border-white"
      />

      {/* User Details Card */}
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full sm:w-4/5 md:w-3/5 lg:w-1/2 text-left">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          {capitalizeWords(userData.name)} Details ({userData.student_id})
        </h2>

        <div className="space-y-4 text-gray-700">
          {/* Name & Mobile */}
          <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
            <p><strong>Name:</strong> {capitalizeWords(userData.name)}</p>
            <p><strong>Mobile:</strong> {userData.contact}</p>
          </div>

          {/* Parent & Parent Contact */}
          <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
            <p><strong>Parent:</strong> {capitalizeWords(userData.parent)}</p>
            <p><strong>Parent Contact:</strong> {userData.parentcontact}</p>
          </div>

          {/* Address */}
          <p><strong>Address:</strong> {capitalizeWords(userData.address)}</p>

          {/* Fee Details */}
          <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
            <p><strong>Total Fee:</strong> ₹{userData.totalFee}</p>
            <p className="text-green-600 font-semibold"><strong>Fee Paid:</strong> ₹{userData.feepaid}</p>
            <p className={userData.pendingfee > 0 ? 'text-red-600 font-semibold' : 'text-green-600 font-semibold'}>
              <strong >Pending Fee:</strong> ₹{userData.pendingfee}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
