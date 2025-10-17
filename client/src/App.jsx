// src/App.jsx
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Registration from './pages/Registration';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';
import Layout from './layout/Layout';
import Content from './components/Content.jsx';
import ContactUs from './pages/ContactUs.jsx';
import UserHome from './components/UserHome.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import AdminLayout from './layout/AdminLayout.jsx';
import AdminHome from './components/AdminHome.jsx'; // 👈 NEW file
import AdminDashboard from './components/AdminDashboard.jsx';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC ROUTES (share Navbar + Footer) */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Content />} />
          <Route path="register" element={<Registration />} />
          <Route path="adminlogin" element={<AdminLogin />} />
          <Route path="login" element={<Login />} />
          <Route path="forgotPassword" element={<ForgotPassword />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="contactus" element={<ContactUs />} />
           <Route
          path="/userHome"
          element={
            <ProtectedRoute>
              <UserHome />
            </ProtectedRoute>
          }
        />
        </Route>

        {/* ADMIN ROUTES (have AdminNavbar + Footer) */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminHome />} /> {/* 👈 default admin page */}
          <Route path="admindashboard" element={<AdminDashboard />} /> {/* 👈 nested */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
