import React, { useEffect, useState } from "react";
import { getAllUsers, deleteUser, updateUser } from "../api/api";
import "../css_admin/ManageUsers.css";
import Sidebar from "./components/Sidebar";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const response = await getAllUsers();

      // ✅ Handle both response types: direct array or wrapped object
      if (Array.isArray(response)) {
        setUsers(response);
      } else if (response?.success && Array.isArray(response.users)) {
        setUsers(response.users);
      } else {
        console.warn("Unexpected user data:", response);
      }
    };
    fetchUsers();
  }, []);

  const handleDelete = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      const response = await deleteUser(userId);
      if (response?.success) {
        setUsers(users.filter((user) => user._id !== userId));
      }
    }
  };

  const handleBanToggle = async (userId, isBanned) => {
    const response = await updateUser(userId, { isBanned: !isBanned });
    if (response?.success) {
      setUsers(
        users.map((user) =>
          user._id === userId ? { ...user, isBanned: !isBanned } : user
        )
      );
    }
  };

  return (
    <div className="admin-users">
        <Sidebar/>
      <h2>All Registered Users</h2>
      <table className="users-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Course</th>
            <th>Reg. Number</th>
            <th>Registered On</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="8">No users found.</td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone || "N/A"}</td>
                <td>{user.department || "N/A"}</td>
                <td>{user.course || "N/A"}</td>
                <td>{user.registrationNumber || "N/A"}</td>
                <td>
                  {user.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : "N/A"}
                </td>
                <td>
                  <button
                    className="ban-btn"
                    onClick={() => handleBanToggle(user._id, user.isBanned)}
                  >
                    {user.isBanned ? "Unban" : "Ban"}
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(user._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ManageUsers;
