import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom"; // Import useNavigate for redirection
import { fetchUserData } from "../api/api";
import { FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import "../css/UserProfile.css";

const UserProfile = () => {
  const { id } = useParams(); // Getting the user id from the URL parameter
  const [user, setUser] = useState(null);
  const navigate = useNavigate(); // Initialize navigate function

  useEffect(() => {
    const getUser = async () => {
      // Fetch user data by id
      const userData = await fetchUserData(id);
      if (userData) {
        setUser(userData);
      }
    };
    getUser();
  }, [id]); // Re-run the effect when id changes

  if (!user) return <p>Loading user details...</p>; // Loading state

  const handleLogout = () => {
    // Clear user session (e.g., remove user ID from localStorage)
    localStorage.removeItem("userId");

    // Optionally, alert the user
    alert("Logged out successfully!");

    // Redirect to the login page
    navigate("/LoginForm"); // Redirect to login page after logout
  };

  return (
    <div className="profile-container">
      <h2>User Profile</h2>
      <FaUserCircle className="profile-icon" />
      <table className="user-details-table">
        <tbody>
          <tr>
            <td>
              <strong>Name:</strong>
            </td>
            <td>{user.name}</td>
          </tr>
          <tr>
            <td>
              <strong>Email:</strong>
            </td>
            <td>{user.email}</td>
          </tr>
          <tr>
            <td>
              <strong>Registration No.:</strong>
            </td>
            <td>{user.registrationNumber}</td>
          </tr>
          <tr>
            <td>
              <strong>Department:</strong>
            </td>
            <td>{user.department}</td>
          </tr>
          <tr>
            <td>
              <strong>Course:</strong>
            </td>
            <td>{user.course}</td>
          </tr>
          <tr>
            <td>
              <strong>Contact:</strong>
            </td>
            <td>{user.phone}</td>
          </tr>
        </tbody>
      </table>

      {/* Logout button */}
      <button className="logout-btn" onClick={handleLogout}>
        <FaSignOutAlt /> Logout
      </button>
    </div>
  );
};

export default UserProfile;
