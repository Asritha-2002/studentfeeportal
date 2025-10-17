// EditStudent.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const EditStudent = ({ student, onClose, refreshList }) => {
  const [user, setUser] = useState({
    batch: '',
    stream: '',
    student_id: '',
    name: '',
    contact: '',
    parent: '',
    parentcontact: '',
    address: '',
    totalFee: '',
    feepaid: ''
  });

  // Pre-fill the form when student prop changes
  useEffect(() => {
    if (student) {
      setUser({
        batch: student.batch || '',
        stream: student.stream || '',
        student_id: student.student_id || '',
        name: student.name || '',
        contact: student.contact || '',
        parent: student.parent || '',
        parentcontact: student.parentcontact || '',
        address: student.address || '',
        totalFee: student.totalFee || '',
        feepaid: student.feepaid || ''
      });
    }
  }, [student]);

  // Handle input changes
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // Submit updated data
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
       `${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/updatestudent/${student._id}`,
        user
      );
      alert(response.data.message);
      onClose();      // Close the form
      refreshList();  // Refresh student list in parent component
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-2xl">
        <h2 className="text-2xl font-semibold text-center mb-6 text-blue-700">
          Edit Student
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Batch */}
          <div>
            <label className="block font-medium mb-1 text-gray-700">Batch:</label>
            <select
              name="batch"
              value={user.batch}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            >
              <option value="">Select Batch</option>
              <option value="2022-2024">2022-2024</option>
              <option value="2023-2025">2023-2025</option>
            </select>
          </div>

          {/* Stream */}
          <div>
            <label className="block font-medium mb-1 text-gray-700">Stream:</label>
            <select
              name="stream"
              value={user.stream}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            >
              <option value="">Select Stream</option>
              <option value="MPC">MPC</option>
              <option value="BiPC">BiPC</option>
              <option value="CEC">CEC</option>
            </select>
          </div>

          {/* Student ID */}
          <div>
            <label className="block font-medium mb-1 text-gray-700">Student ID:</label>
            <input
              type="text"
              name="student_id"
              value={user.student_id}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Name */}
          <div>
            <label className="block font-medium mb-1 text-gray-700">Name:</label>
            <input
              type="text"
              name="name"
              value={user.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Contact */}
          <div>
            <label className="block font-medium mb-1 text-gray-700">Contact:</label>
            <input
              type="text"
              name="contact"
              value={user.contact}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Parent Name */}
          <div>
            <label className="block font-medium mb-1 text-gray-700">Parent Name:</label>
            <input
              type="text"
              name="parent"
              value={user.parent}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Parent Contact */}
          <div>
            <label className="block font-medium mb-1 text-gray-700">Parent Contact:</label>
            <input
              type="text"
              name="parentcontact"
              value={user.parentcontact}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Address */}
          <div>
            <label className="block font-medium mb-1 text-gray-700">Address:</label>
            <textarea
              name="address"
              rows="3"
              value={user.address}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            ></textarea>
          </div>

          {/* Total Fee */}
          <div>
            <label className="block font-medium mb-1 text-gray-700">Total Fee:</label>
            <input
              type="text"
              name="totalFee"
              value={user.totalFee}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Fee Paid */}
          <div>
            <label className="block font-medium mb-1 text-gray-700">Fee Paid:</label>
            <input
              type="text"
              name="feepaid"
              value={user.feepaid}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-between mt-6">
            <button
              type="submit"
              className="bg-blue-600 text-white font-medium px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
            >
              Update
            </button>
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-300 text-gray-800 font-medium px-6 py-2 rounded-lg hover:bg-gray-400 transition duration-200"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditStudent;
