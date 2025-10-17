import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai'

const ForgotPassword = () => {
  const initial = { email: '', password: '', conPassword: '' }
  const [credentials, setCredentials] = useState(initial)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConPassword, setShowConPassword] = useState(false)

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (credentials.password !== credentials.conPassword) {
      setError('Password mismatch, please check!')
      return
    }
    console.log(credentials)
    setCredentials(initial)
    setError('')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-blue-100 px-4 py-8">
      <form className="bg-white p-6 md:p-8 rounded-xl shadow-lg w-full max-w-md" onSubmit={handleSubmit}>
        <h1 className="text-2xl md:text-3xl font-bold text-center text-blue-700 mb-6">
          Update Credentials
        </h1>

        {/* Email */}
        <label className="block text-gray-700 font-medium mb-1" htmlFor="email">
          Enter your email address
        </label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="e.g., asritha@gmail.com"
          value={credentials.email}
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
            placeholder="e.g., Asritha@2022"
            value={credentials.password}
            onChange={handleChange}
            required
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <span
            className="absolute right-3 top-2.5 cursor-pointer text-gray-500"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
          </span>
        </div>

        {/* Confirm Password */}
        <label className="block text-gray-700 font-medium mb-1" htmlFor="conPassword">
          Confirm Password
        </label>
        <div className="relative mb-6">
          <input
            type={showConPassword ? 'text' : 'password'}
            id="conPassword"
            name="conPassword"
            placeholder="e.g., Asritha@2022"
            value={credentials.conPassword}
            onChange={handleChange}
            required
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <span
            className="absolute right-3 top-2.5 cursor-pointer text-gray-500"
            onClick={() => setShowConPassword(!showConPassword)}
          >
            {showConPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
          </span>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-200"
        >
          Update
        </button>

        <p className="text-red-600 my-4 text-center">{error}</p>

       
      </form>
    </div>
  )
}

export default ForgotPassword
