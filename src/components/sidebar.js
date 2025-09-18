import React from 'react';
import { Link } from 'react-router-dom';

function Sidebar() {
  return (
    <div className="bg-dark text-white p-3" style={{ width: '250px', minHeight: '100vh' }}>
      <h4 className="text-center mb-4">Admin Panel</h4>
      <ul className="nav flex-column">
        <li className="nav-item mb-2">
          <Link to="/" className="nav-link text-white">Dashboard</Link>
        </li>
        <li className="nav-item mb-2">
          <Link to="/venues" className="nav-link text-white">Venues</Link>
        </li>
        <li className="nav-item mb-2">
          <Link to="/enquiries" className="nav-link text-white">Enquiries</Link>
        </li>
        <li className="nav-item mb-2">
          <Link to="/profile" className="nav-link text-white">Profile</Link>
        </li>
        <li className="nav-item mt-4">
          <Link to="/login" className="nav-link text-white">Login</Link>
        </li>
        <li className="nav-item mt-4">
          <Link to="/logout" className="nav-link text-white">Logout</Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
