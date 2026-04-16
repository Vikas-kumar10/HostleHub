import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import "../../css_admin/css_components/UserTable.css";

const UserTable = ({ users, onEdit, onDelete }) => {
    return (
        <div className="table-container">
            <h2>Manage Users</h2>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.length > 0 ? (
                        users.map((user) => (
                            <tr key={user._id}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.role}</td>
                                <td>
                                    <button className="edit-btn" onClick={() => onEdit(user)}>
                                        <FaEdit />
                                    </button>
                                    <button className="delete-btn" onClick={() => onDelete(user._id)}>
                                        <FaTrash />
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="4">No users found</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default UserTable;
