import React, { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "./components/Sidebar";
import OrderFilter from "./components/OrderFilter";
import OrderCard from "./components/OrderCard";
import "../css_admin/ManageOrders.css";

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState({
    status: "All",
    paymentMethod: "All",
    productType: "All"
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch orders based on filter
  const fetchFilteredOrders = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/orders", {
        params: filter,
      });
      setOrders(response.data);
    } catch (err) {
      console.error("Error fetching orders:", err);
      setError("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFilteredOrders();
  }, [filter]);  // 

  return (
    <div className="flex">
      <Sidebar />
      <div className="manage-orders-container">
        <h1 className="text-3xl font-bold mb-6">Manage Orders</h1>
        <OrderFilter setFilter={setFilter} /> {/* OrderFilter component */}

        {loading ? (
          <p>Loading orders...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : orders.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          <div className="order-list">
            {orders.map((order) => (
              <OrderCard key={order._id} order={order} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageOrders;
