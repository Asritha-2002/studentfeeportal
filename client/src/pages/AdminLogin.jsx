import axios from 'axios';
import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from "react-icons/fa";


const AdminLogin = () => {
  const [showPassword, setShowPassword] = useState(false); // new state
  const navigate = useNavigate();
  //const { login } = useContext(AuthContext);
  const togglePassword = () => setShowPassword(!showPassword); // toggle function
  const [credentials, setCredentials] = useState({ username: '', password: '' });
 
const [status,setStatus]=useState({
    error:'',
    success:''
  })
  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await axios.post(
      `${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/adminlogin`,
      credentials
    );

    const { token, message } = response.data;
    setStatus({ success: message, error: '' });

    // Save credentials properly
    localStorage.setItem('credentials', JSON.stringify(credentials));
    alert(message);

    // Navigate only if credentials exist
    const storedCredentials = localStorage.getItem('credentials');
    if (storedCredentials) {
      navigate('/admin');
    }
  } catch (err) {
    setStatus({
      error: err.response?.data?.message || err.message,
      success: ''
    });
  }

  setCredentials({ username: '', password: '' });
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
        <label className="block text-gray-700 font-medium mb-1" htmlFor="username">
          Enter your Username
        </label>
        <input
          type="text"
          id="username"
          name="username"
          
          value={credentials.username}
          onChange={handleChange}
          required
          className="w-full p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Password */}
        <label
          className="block text-gray-700 font-medium mb-1"
          htmlFor="password"
        >
          Enter your Password
        </label>
       <div className="relative">
  <input
    type={showPassword ? "text" : "password"} // toggle type
    id="password"
    name="password"
    
    value={credentials.password}
    onChange={handleChange}
    required
    className="w-full p-2 border border-gray-300 rounded-lg mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400 pr-10"
  />
  <span
    className="absolute right-3 top-2.5 cursor-pointer text-gray-500"
    onClick={togglePassword}
  >
    {showPassword ? <FaEyeSlash /> : <FaEye />}
  </span>
</div>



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

        {/* <p className="my-4">
          Don't have an account please{' '}
          <Link
            to="/register"
            className="cursor-pointer hover:underline text-green-600"
          >
            register
          </Link>
        </p>
        <p>
          Forgot Password?{' '}
          <Link to="/forgotPassword" className="text-red-600 underline">
            Click here
          </Link>
        </p> */}
      </form>
    </div>
  );
};

export default AdminLogin;
