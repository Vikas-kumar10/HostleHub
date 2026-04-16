import React from "react";
import { Link } from "react-router-dom";
import "../../css_admin/css_components/Sidebar.css";

const Sidebar = () => {
    return (
        <div className="sidebar fixed-sidebar">
            <h2>Admin Panel</h2>
            <ul>
                <li><Link to="/admin/dashboard">Dashboard</Link></li>
                <li><Link to="/admin/users">Manage Users</Link></li>
                <li><Link to="/admin/products">Manage Products</Link></li>
                <li><Link to="/admin/orders">Manage Orders</Link></li>
                <li><Link to="/admin/settings">Settings</Link></li>
            </ul>
        </div>
    );
};

export default Sidebar;

