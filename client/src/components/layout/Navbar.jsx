// client/src/components/layout/Navbar.jsx

import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login'); // Redirect to login after logout
  };

  return (
    <nav className="bg-gray-800 text-white shadow-lg">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-3xl hover:text-indigo-400" style={{ fontWeight: '900' }}>
          QuickDesk
        </Link>
        <div className="flex items-center space-x-4">
          {user ? (
            // If user is logged in, show these links
            <>
              <span className="hidden sm:block">Hello, {user.displayName || 'User'}</span>
              <Link to="/" className="hover:text-indigo-400">Dashboard</Link>
              <Link to="/profile" className="hover:text-indigo-400">Profile</Link>
              {user.role === 'Admin' && (
                <Link to="/admin/dashboard" className="hover:text-indigo-400">Admin Dashboard</Link>
              )}
              {user.role === 'Support Agent' && (
                <Link to="/agent/dashboard" className="hover:text-indigo-400">Agent Dashboard</Link>
              )}
              <button
                onClick={handleLogout}
                className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg font-semibold"
              >
                Logout
              </button>
            </>
          ) : (
            // If user is not logged in, show these links
            <>
              <Link to="/login" className="text-white">Login</Link>
              <Link
                to="/signup"
                className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg font-semibold text-white"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;