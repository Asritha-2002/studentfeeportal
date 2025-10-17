import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaUsers, FaEdit, FaTrash, FaEye, FaInfoCircle, FaArrowLeft } from 'react-icons/fa';
import EditStudent from './EditStudent'; // adjust path

// Payment badge
const PaymentBadge = ({ status }) => (
  <span
    className={`px-2 py-0.5 sm:px-3 sm:py-1 text-xs font-semibold rounded-full uppercase
      ${status === 'Done' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
  >
    {status}
  </span>
);

const capitalizeWords = (str) => {
  if (!str) return '';
  return str
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

// Student Detail View
const StudentDetailView = ({ student, onBack, onEdit, onDelete }) => {
  if (!student) return null;

  const totalFee = student.totalFee;
  const feePaid = student.feepaid;
  const pendingFee = student.pendingfee;

  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-lg mt-4 sm:mt-6">
      <button
        onClick={onBack}
        className="flex items-center text-amber-600 hover:text-amber-800 transition-colors font-semibold mb-6 p-2 rounded-lg hover:bg-amber-50 text-sm"
      >
        <FaArrowLeft className="mr-2 text-xl" /> Back to Student List
      </button>

      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-800 flex items-center">
              <FaInfoCircle className="mr-2 text-amber-600" /> {capitalizeWords(student.name)}
            </h2>
            <p className="text-sm text-gray-500">Student ID: {student.student_id}</p>
          </div>
          <div className="mt-3 sm:mt-0">
            <span
              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                Number(student.pendingfee) === 0
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {Number(student.pendingfee) === 0 ? 'Fee Done' : 'Fee Pending'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-lg border border-gray-200">
          <div>
            <p className="text-gray-500 font-semibold">Total Fee</p>
            <p className="text-gray-800 font-bold">₹ {totalFee}</p>
          </div>
          <div>
            <p className="text-gray-500 font-semibold">Fee Paid</p>
            <p className="text-gray-800 font-bold">₹ {feePaid}</p>
          </div>
          <div>
            <p className="text-gray-500 font-semibold">Pending Fee</p>
            <p className="text-red-600 font-bold">₹ {pendingFee}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <p className="text-gray-500 font-semibold">Contact No.</p>
            <p className="text-gray-800 font-bold">{student.contact}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <p className="text-gray-500 font-semibold">Parent Name</p>
            <p className="text-gray-800 font-bold">{capitalizeWords(student.parent)}</p>
            <p className="text-gray-500 font-semibold mt-2">Parent Contact</p>
            <p className="text-gray-800 font-bold">{student.parentcontact}</p>
          </div>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <p className="text-gray-500 font-semibold">Residential Address</p>
          <p className="text-gray-800 font-bold">{capitalizeWords(student.address)}</p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mt-4">
          <button
            onClick={() => onEdit(student)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <FaEdit /> Edit
          </button>
          <button
            onClick={() => onDelete(student._id)}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <FaTrash /> Delete
          </button>
        </div>
      </div>
    </div>
  );
};

// Main Component
const ManageStudents = () => {
  const batches = ['2023-2025', '2022-2024'];
  const streams = ['MPC', 'BiPC', 'CEC'];

  const [students, setStudents] = useState([]);
  const [selectedBatch, setSelectedBatch] = useState(batches[0]);
  const [selectedStream, setSelectedStream] = useState(streams[0]);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [view, setView] = useState('list');
  const [editingStudent, setEditingStudent] = useState(null);

  const fetchStudents = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/students?batch=${selectedBatch}&stream=${selectedStream}`
      );
      setStudents(res.data);
      if (view === 'detail') {
        setSelectedStudent(null);
        setView('list');
      }
    } catch (err) {
      console.error('Error fetching students:', err);
      setStudents([]);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [selectedBatch, selectedStream]);

  const handleViewMore = (student) => {
    setSelectedStudent(student);
    setView('detail');
  };

  const handleBackToList = () => {
    setSelectedStudent(null);
    setView('list');
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
  };

  const handleCloseForm = () => {
    setEditingStudent(null);
    fetchStudents();
  };

  // DELETE student
  const handleDelete = async (studentId) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this student?');
    if (!confirmDelete) return;

    try {
      await axios.delete(`${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/deletestudent/${studentId}`);
      alert('Student deleted successfully');
      fetchStudents();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete student');
    }
  };

  const  handleFilterSubmit=async(e)=>{
    e.preventDefault();
    const data=document.getElementById('studentId').value;
    console.log(data);
const res = await axios.get(
        `${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/students?batch=${selectedBatch}&stream=${selectedStream}`
      );

    let filtered= res.data.filter((student)=>student.student_id == data);
console.log(filtered);

   setStudents(filtered);

   
            

  }

  const StudentListTable = () => (
    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-lg">
     <div className="">
       <h2 className="text-base font-bold text-gray-800 mb-4">
        Students in <span className="text-amber-700">{selectedBatch} - {selectedStream}</span>
      </h2>
      <form className='flex gap-2 mb-2 justify-center mb-5' onSubmit={handleFilterSubmit}>
        <input className='border-2 border-gray-800 rounded-full pl-3 '
        
       
        type='search' placeholder='by name , studentID' id='studentId'/>
        <button className='bg-gray-900 text-white pl-5 pr-5 pt-2 pb-2 rounded-full '>Search</button>
      </form>
     </div>
      <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
      
        <table className="min-w-full divide-y divide-gray-200 text-xs sm:text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-2 sm:px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="hidden md:table-cell px-2 sm:px-6 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="hidden md:table-cell px-2 sm:px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment status</th>
              <th className="px-2 sm:px-6 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {students.map((student) => (
              <tr key={student._id} className="hover:bg-gray-50 transition-colors">
                <td className="px-2 sm:px-3 py-2 text-sm font-medium text-gray-900">{student.student_id}</td>
                <td className="hidden md:table-cell px-2 sm:px-6 py-2 text-sm text-gray-700">{capitalizeWords(student.name)}</td>
                <td className="hidden md:table-cell px-2 sm:px-3 py-2 text-sm">
                  <PaymentBadge status={student.pendingfee === '0' ? 'Done' : 'Pending'} />
                </td>
                <td className="px-2 sm:px-6 py-2 text-center text-sm font-medium flex justify-center gap-2">
                  <button
                    onClick={() => handleViewMore(student)}
                    className="text-amber-600 hover:text-amber-800 p-1 sm:p-1.5 rounded-full hover:bg-amber-100 transition-colors"
                  >
                    <FaEye />
                  </button>
                  <button
                    onClick={() => handleEdit(student)}
                    className="hidden md:inline text-blue-600 hover:text-blue-800 p-1 sm:p-1.5 rounded-full hover:bg-blue-100 transition-colors"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => handleDelete(student._id)}
                    className="hidden md:inline text-red-600 hover:text-red-800 p-1 sm:p-1.5 rounded-full hover:bg-red-100 transition-colors"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
            {students.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-4 text-gray-500">
                  No students found for this selection.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="space-y-4 font-sans min-h-screen ">
      <h1 className="text-xl sm:text-3xl font-extrabold text-gray-900   pl-4 rounded-sm p-3 ">
        <FaUsers className="inline mr-3 text-2xl mb-1 text-xl" />Student Management
      </h1>

      {/* Batch Selector */}
      <div className="bg-white p-4 rounded-xl shadow-md border-t-4 border-amber-500">
        <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-3">Select Batch</h2>
        <div className="flex flex-wrap gap-2 sm:gap-3">
          {batches.map((batch) => (
            <button
              key={batch}
              onClick={() => setSelectedBatch(batch)}
              className={`px-4 py-1.5 sm:px-5 sm:py-1.5 text-xs sm:text-sm rounded-lg font-medium transition-colors duration-200
                ${selectedBatch === batch ? 'bg-amber-600 text-white shadow-lg ring-2 ring-amber-400' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
            >
              {batch}
            </button>
          ))}
        </div>
      </div>

      {/* Stream Selector */}
      <div className="bg-white p-4 rounded-xl shadow-md">
        <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-3">
          Select Stream in Batch: <span className="text-amber-700">{selectedBatch}</span>
        </h2>
        <div className="flex flex-wrap gap-2 sm:gap-3">
          {streams.map((stream) => (
            <button
              key={stream}
              onClick={() => setSelectedStream(stream)}
              className={`px-4 py-1.5 sm:px-5 sm:py-1.5 text-xs sm:text-sm rounded-lg font-medium transition-colors duration-200
                ${selectedStream === stream ? 'bg-gray-800 text-amber-500 shadow-lg ring-2 ring-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
            >
              {stream}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      {editingStudent ? (
        <EditStudent
          student={editingStudent}
          onClose={handleCloseForm}
          refreshList={fetchStudents}
        />
      ) : (
        <div className="mt-4">
          {view === 'list' ? (
            <StudentListTable />
          ) : (
            <StudentDetailView
              student={selectedStudent}
              onBack={handleBackToList}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default ManageStudents;
