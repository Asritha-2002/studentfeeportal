import React, { useState, useRef, useContext } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import ReCAPTCHA from 'react-google-recaptcha';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { AuthContext } from '../context/AuthContext.jsx';

const Registration = () => {
  const navigate = useNavigate();
   const { login } = useContext(AuthContext);
  const initial = { name: '', email: '', password: '' };
  const [user, setUser] = useState(initial);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [recaptchaToken, setRecaptchaToken] = useState(null);
  const recaptchaRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleRecaptcha = (token) => {
    setRecaptchaToken(token);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!recaptchaToken) {
      alert('Please complete the reCAPTCHA to continue.');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/register`, {
        ...user,
        token: recaptchaToken, // send recaptcha token to backend for verification
      });

     const { token, message, user:registeredUser } = response.data;
      alert(message);

      // Use AuthContext login
      login(registeredUser, token);

      navigate('/userHome');
    } catch (err) {
      if (err.response && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError(err.message);
      }
    } finally {
      setUser(initial);
      recaptchaRef.current?.reset();
      setRecaptchaToken(null);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-blue-100 px-4 py-8">
      <form
        className="bg-white p-6 md:p-8 rounded-xl shadow-lg w-full max-w-md"
        onSubmit={handleSubmit}
      >
        <h1 className="text-2xl md:text-3xl font-bold text-center text-blue-700 mb-6">
          Register as a Student
        </h1>

        {/* Name */}
        <label className="block text-gray-700 font-medium mb-1" htmlFor="name">
          Enter your name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="e.g., Asritha Devi Saladi"
          value={user.name}
          onChange={handleChange}
          pattern="[a-zA-Z\s]{4,30}"
          title="Enter valid name"
          required
          className="w-full p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Email */}
        <label className="block text-gray-700 font-medium mb-1" htmlFor="email">
          Enter your email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="e.g., asritha123@gmail.com"
          value={user.email}
          onChange={handleChange}
          required
          className="w-full p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Password */}
        <label className="block text-gray-700 font-medium mb-1" htmlFor="password">
          Enter your password
        </label>
        <div className="relative mb-6">
          <input
            type={showPassword ? 'text' : 'password'}
            id="password"
            name="password"
            placeholder="e.g., Asritha@2022"
            value={user.password}
            onChange={handleChange}
            pattern="^(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Z].{7,}$"
            title="Password must start with capital, include one special character, and be at least 8 characters"
            required
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <span
            className="absolute right-3 top-2/4 -translate-y-2/4 cursor-pointer text-gray-500"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        {/* reCAPTCHA */}
        <div className="mb-4">
          <ReCAPTCHA
            sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
            onChange={handleRecaptcha}
            ref={recaptchaRef}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 bg-blue-600 text-white font-semibold rounded-lg transition duration-200 ${
            loading ? 'opacity-60 cursor-not-allowed' : 'hover:bg-blue-700'
          }`}
        >
          {loading ? 'Signing Up...' : 'Sign Up'}
        </button>

        <p className="text-red-600 my-4 text-center">{error}</p>
        <p className="my-4 text-center">
          Already registered?{' '}
          <Link to="/login" className="text-green-600 cursor-pointer hover:underline">
            login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Registration;
