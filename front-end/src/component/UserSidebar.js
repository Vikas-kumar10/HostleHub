
import React from "react";
import "../css/UserSidebar.css";
import { FaSignOutAlt, FaUserCircle } from "react-icons/fa";

const UserSidebar = ({ user, onClose, onLogout }) => {
  return (
    <div className="user-sidebar">
      <div className="sidebar-header">
        <div className="sidebar-icon" />
        <h3>{user.name}</h3>
        <button className="close-btn" onClick={onClose}>✖</button>
      </div>

      <div className="user-icon">
        <FaUserCircle className="sidebar-icon" />
        
      </div>

      <table className="sidebar-table">
        <tbody>
          <tr><td><strong>Email:</strong></td><td>{user.email}</td></tr>
          <tr><td><strong>Registration No.:</strong></td><td>{user.registrationNumber}</td></tr>
          <tr><td><strong>Department:</strong></td><td>{user.department}</td></tr>
          <tr><td><strong>Course:</strong></td><td>{user.course}</td></tr>
          <tr><td><strong>Contact:</strong></td><td>{user.phone}</td></tr>
        </tbody>
      </table>

      <button className="logout-btn" onClick={onLogout}>
        <FaSignOutAlt /> Logout
      </button>
    </div>
  );
};

export default UserSidebar;
