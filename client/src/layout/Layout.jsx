// src/layout/Layout.jsx
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {/* Outlet will show the content of nested routes dynamically */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
