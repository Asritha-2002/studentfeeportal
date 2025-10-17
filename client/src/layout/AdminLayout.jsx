// src/layout/Layout.jsx
import React from 'react';
import Footer from '../components/Footer';
import { Outlet } from 'react-router-dom';
import AdminNavbar from '../components/AdminNavbar';

const AdminLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <AdminNavbar />
      <main className="flex-grow">
        {/* Outlet will show the content of nested routes dynamically */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default AdminLayout;
