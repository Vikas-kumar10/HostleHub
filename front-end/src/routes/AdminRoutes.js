import { Routes, Route } from "react-router-dom";
import Dashboard from "../admin/Dashboard";
import ManageUsers from "../admin/ManageUsers";
import ManageProducts from "../admin/ManageProducts";
import ManageOrders from "../admin/ManageOrders";
import Settings from "../admin/Settings";

const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="users" element={<ManageUsers />} />
      <Route path="products" element={<ManageProducts />} />
      <Route path="orders" element={<ManageOrders />} />
      <Route path="settings" element={<Settings />} />
    </Routes>
  );
};

export default AdminRoutes;





/*
import { Routes, Route } from "react-router-dom";
import Dashboard from "../admin/Dashboard";
import ManageUsers from "../admin/ManageUsers";
import ManageProducts from "../admin/ManageProducts";
import Orders from "../admin/Orders";
import AdminLogin from "../admin/AdminLogin";
import Settings from "../admin/Settings";

const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="login" element={<AdminLogin />} />
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="users" element={<ManageUsers />} />
      <Route path="products" element={<ManageProducts />} />
      <Route path="orders" element={<Orders />} />
      <Route path="settings" element={<Settings />} />
    </Routes>
  );
};

export default AdminRoutes;
*/
