import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { FaUsers,FaUser, FaLock, FaCalendarAlt, FaPlus, FaChartLine } from "react-icons/fa";

// Dashboard Content Component
const DashboardContent = () => {
  let [total,setTotal]=useState({
    totalStudents:'',
    totalFeePaid:''
  });
  useEffect(()=>{
  async function getTotal(){
  try{
      const response=await axios.get(`${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/gettotal`);
    setTotal({
      totalStudents:response.data.totalStudents,
    totalFeePaid:response.data.totalFeePaid
    })
  }catch(err){
    console.log(err.message);
    
  }
 
    

    }
     getTotal();

  },[])
  return(
     <div className="space-y-6">
    <h1 className="text-xl sm:text-3xl font-extrabold text-gray-800  inline-block pb-1">
     <FaUser className="inline mr-3 text-2xl mb-1 text-xl" />Admin Dashboard Overview
    </h1>

    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Left Side */}
        <div className="flex flex-col gap-4">
          <div className="bg-gray-100 p-4 rounded-lg flex items-center justify-center">
            <div className="w-full h-48 bg-gray-200 rounded-lg flex flex-col items-center justify-center border-4 border-amber-600/50">
              <FaChartLine className="text-6xl text-amber-700 mb-2" />
              <p className="text-lg text-gray-700 font-semibold">Fee Portal Analytics</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg border border-amber-600/30 text-center">
              <p className="text-3xl font-bold text-gray-800">{total.totalStudents}</p>
              <p className="text-sm text-gray-500">Total Students</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg border border-amber-600/30 text-center">
            
            <p className="text-xl font-bold text-green-600">
  ₹{total.totalFeePaid}
</p>

              <p className="text-sm text-gray-500">Fees Collected</p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div>
          <h2 className="text-base  font-semibold text-gray-800 mb-3 border-b border-gray-300 pb-2">
            Admin Role & Responsibilities
          </h2>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-3">
              <FaUsers className="mt-1 text-amber-600 flex-shrink-0" />
              <span className='text-justify'>
                <strong>Student Management:</strong> Oversee registration, updates, and removal of student records, ensuring data accuracy.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <FaLock className="mt-1 text-amber-600 flex-shrink-0" />
              <span className='text-justify'>
                <strong>System Security:</strong> Manage user accounts, permissions, and regularly update security settings like changing passwords.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <FaCalendarAlt className="mt-1 text-amber-600 flex-shrink-0" />
              <span className='text-justify'>
                <strong>Portal Maintenance:</strong> Monitor system performance and coordinate with technical staff for timely updates and backups.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <FaPlus className="mt-1 text-amber-600 flex-shrink-0" />
              <span className='text-justify'>
                <strong>Fee Oversight:</strong> Track and manage student fee submissions, generating reports for finance and audit purposes.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
  )
};

export default DashboardContent;
