import React, { useState } from 'react';
import axios from 'axios';

const AddStudent = () => {
  const initial = {
    batch: '',
    stream: '',
    student_id: '',
    name: '',
    contact: '',
    parent: '',
    parentcontact: '',
    address: '',
    totalFee: '',
    feepaid:''
  };

  const [user, setUser] = useState(initial);

  const handleUserData = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleFormSubmit = async(e) => {
    e.preventDefault();
    try{
    let response=await axios.post(`${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/addstudent`,user);
    const {message}=response.data;
    alert(message);
}catch(err){
    if(err.response && err.response.data.message){
        alert(err.response.data.message);
        return;
    }else{
        alert(err.message);
        return;
    }

}
    setUser(initial);
  };

  return (
    <div className="flex justify-center items-center min-h-screen ">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-2xl">
        <h2 className="text-2xl font-semibold text-center mb-6 text-blue-700">
          Add a Student
        </h2>
        <form onSubmit={handleFormSubmit} className="space-y-5">

          {/* Batch Selection */}
          <div>
            <label htmlFor="batch" className="block font-medium mb-1 text-gray-700">
               <span className='text-red-600'>*</span>Select Year of Batch:
            </label>
            <select
              name="batch"
              id="batch"
              value={user.batch}
              onChange={handleUserData}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            >
              <option value="">Select</option>
              <option value="2022-2024">2022 - 2024</option>
              <option value="2023-2025">2023 - 2025</option>
            </select>
          </div>

          {/* Stream Selection */}
          <div>
            <label htmlFor="stream" className="block font-medium mb-1 text-gray-700">
               <span className='text-red-600'>*</span>Select Stream:
            </label>
            <select
              name="stream"
              id="stream"
              value={user.stream}
              onChange={handleUserData}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            >
              <option value="">Select</option>
              <option value="MPC">MPC</option>
              <option value="BiPC">BiPC</option>
              <option value="CEC">CEC</option>
            </select>
          </div>

          {/* Student ID */}
          <div>
            <label htmlFor="student_id" className="block font-medium mb-1 text-gray-700">
             <span className='text-red-600'>*</span>Student ID:
            </label>
            <input
              type="text"
              id="student_id"
              placeholder="e.g., 22A21F0063"
              value={user.student_id}
              onChange={handleUserData}
              name="student_id"
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Student Name */}
          <div>
            <label htmlFor="name" className="block font-medium mb-1 text-gray-700">
               <span className='text-red-600'>*</span>Student Name:
            </label>
            <input
              type="text"
              id="name"
              placeholder="e.g., Saladi Asritha Devi"
              value={user.name}
              onChange={handleUserData}
              name="name"
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Contact */}
          <div>
            <label htmlFor="contact" className="block font-medium mb-1 text-gray-700">
               <span className='text-red-600'>*</span>Contact:
            </label>
            <input
              type="text"
              id="contact"
              placeholder="e.g., 810603245"
              value={user.contact}
              onChange={handleUserData}
              name="contact"
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Parent Name */}
          <div>
            <label htmlFor="parent" className="block font-medium mb-1 text-gray-700">
               <span className='text-red-600'>*</span>Parent Name:
            </label>
            <input
              type="text"
              id="parent"
              placeholder="e.g., Saladi Bhaskara Rao"
              value={user.parent}
              onChange={handleUserData}
              name="parent"
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Parent Contact */}
          <div>
            <label htmlFor="parentcontact" className="block font-medium mb-1 text-gray-700">
               <span className='text-red-600'>*</span>Parent Contact:
            </label>
            <input
              type="text"
              id="parentcontact"
              placeholder="e.g., 8897813241"
              value={user.parentcontact}
              onChange={handleUserData}
              name="parentcontact"
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Address */}
          <div>
            <label htmlFor="address" className="block font-medium mb-1 text-gray-700">
               <span className='text-red-600'>*</span>Address:
            </label>
            <textarea
              id="address"
              placeholder="e.g., 1-420/1, AP, India"
              value={user.address}
              onChange={handleUserData}
              name="address"
              rows="3"
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            ></textarea>
          </div>

          {/* Total Fee */}
          <div>
            <label htmlFor="totalFee" className="block font-medium mb-1 text-gray-700">
               <span className='text-red-600'>*</span>Total Fee:
            </label>
            <input
              type="text"
              id="totalFee"
              placeholder="e.g., 1,50,000"
              value={user.totalFee}
              onChange={handleUserData}
              name="totalFee"
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

           <div>
            <label htmlFor="feepaid" className="block font-medium mb-1 text-gray-700">
               <span className='text-red-600'>*</span>Fee Paid:
            </label>
            <input
              type="text"
              id="feepaid"
              placeholder="e.g., 1,50,000"
              value={user.feepaid}
              onChange={handleUserData}
              name="feepaid"
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Submit Button */}
          <div className="text-center mt-6">
            <button
              type="submit"
              className="bg-blue-600 text-white font-medium px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudent;
