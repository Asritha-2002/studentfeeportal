import axios from 'axios';
import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';
import { FaEye, FaEyeSlash } from 'react-icons/fa'; // 👈 Import eye icons

const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [credentials, setCredentials] = useState({ student_id: '', password: '' });
  const [status,setStatus]=useState({
    error:'',
    success:''
  })
  const [showPassword, setShowPassword] = useState(false); // 👈 toggle state

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log(import.meta.env.VITE_REACT_APP_BACKEND_BASEURL);
      const response = await axios.post(
        
        `${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/login`,
        credentials
      );
      const { token, message, user } = response.data;
      console.log(user);
      
     setStatus({
      ...status,
      success:message
     })
       localStorage.setItem('credentials', JSON.stringify(credentials));
      alert(message);

       login(user, token);
      const storedCredentials = localStorage.getItem('credentials');
    if (storedCredentials) {
      navigate('/userHome');
    }
    } catch (err) {
      if (err.response && err.response.data.message) {

        setStatus({
      ...status,
      error:err.response.data.message
     })
        
        return;
      } else {
        setStatus({
      ...status,
      error:err.message
     })
        return;
      }
    }
    setCredentials({ student_id: '', password: '' });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-blue-100 px-4 py-8">
      <form
        className="bg-white p-6 md:p-8 rounded-xl shadow-lg w-full max-w-md"
        onSubmit={handleSubmit}
      >
        <h1 className="text-2xl md:text-3xl font-bold text-center text-blue-700 mb-6">
          Login to your Dashboard
        </h1>

        {/* Email */}
        <label className="block text-gray-700 font-medium mb-1" htmlFor="email">
          Enter your Username
        </label>
        <input
          type="text"
          id="email"
          name="student_id"
          placeholder="e.g., 22A21F0063"
          value={credentials.student_id}
          onChange={handleChange}
          required
          className="w-full p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Password */}
        <label className="block text-gray-700 font-medium mb-1" htmlFor="password">
          Enter your Password
        </label>

        <div className="relative mb-6">
          <input
            type={showPassword ? 'text' : 'password'}
            id="password"
            name="password"
            value={credentials.password}
            onChange={handleChange}
            required
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* 👁️ Toggle Button */}
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-3 flex items-center text-gray-600 hover:text-blue-600"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        {/* <p className="text-red-600 pb-2 text-center">{error}</p>
        <p className="text-red-600 pb-2 text-center">{error}</p> */}
        {
          status.error?<p className="text-red-600 pb-2 text-center">{status.error}</p>
          :
          <p className="text-green-600 pb-2 text-center">{status.success}</p>
        }

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-200"
        >
          Sign In
        </button>
      </form>


      
    </div>
  );
};

export default Login;
