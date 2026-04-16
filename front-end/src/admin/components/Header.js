import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { fetchAdminDetails } from "../../api/adminApi";
import { FaUserCircle, FaSignOutAlt, FaCog } from "react-icons/fa";
import "../../css_admin/css_components/Header.css";

const Header = () => {
    const [admin, setAdmin] = useState(null);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const getAdmin = async () => {
            const adminData = await fetchAdminDetails();
            if (adminData) setAdmin(adminData);
        };
        getAdmin();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("adminToken");
        navigate("/admin/login");
    };

    return (
        <header className="admin-header">
            <div className="logo">
                <h2>Admin Dashboard</h2>
            </div>
            <div className="admin-info">
                <div className="profile" onClick={() => setDropdownOpen(!dropdownOpen)}>
                    <FaUserCircle className="profile-icon" />
                    <span>{admin ? admin.name : "Admin"}</span>
                </div>

                {dropdownOpen && (
                    <div className="dropdown-menu">
                        <Link to="/admin/settings"><FaCog /> Settings</Link>
                        <button onClick={handleLogout}><FaSignOutAlt /> Logout</button>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
