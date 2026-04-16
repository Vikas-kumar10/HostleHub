import React, { useState, useEffect } from "react";
import "../css/MyOrders.css";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const userId = localStorage.getItem("userId");

  // Fetch all orders for this user
  const fetchOrders = async () => {
    if (!userId) {
      setError("User not logged in.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/orders/user-orders/${userId}`,
        {
          method: "GET",
          headers: {
            "Cache-Control": "no-cache", // Ensure fresh data from backend
          },
        }
      );

      if (!response.ok) throw new Error("Failed to fetch orders");

      const data = await response.json();
      setOrders(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Cancel a specific order and delete it
  const cancelOrder = async (orderId) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/orders/cancel/${orderId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!res.ok) throw new Error("Failed to cancel order");

      // Remove the cancelled order from the state
      const updatedOrders = orders.filter((order) => order._id !== orderId);
      setOrders(updatedOrders);

      alert("Order cancelled and deleted successfully");
    } catch (err) {
      console.error(err);
      alert("Error cancelling order");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []); // Empty array ensures this runs only once when the component is mounted

  if (loading) return <div>Loading your orders...</div>;
  if (error) return <div className="error">❌ {error}</div>;

  return (
    <div className="my-orders-container">
      <h1>🛒 My Orders</h1>
      {orders.length === 0 ? (
        <p>You have no orders.</p>
      ) : (
        orders.map((order) => (
          <div key={order._id} className="order-container">
            {/* Main Order Details Table */}
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Status</th>
                  <th>Items</th>
                  <th>Total Price</th>
                  <th>Payment Method</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{order.transactionId}</td>
                  <td>{order.status}</td>
                  <td>
                    <ul>
                      {order.items.map((item, index) => (
                        <li key={index}>
                          {item.name} - ₹{item.price}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td>₹{order.totalPrice}</td>
                  <td>{order.paymentMethod}</td>
                </tr>
              </tbody>
            </table>

            {/* Shipping Details Table */}
            <div className="shipping-details-container">
              <h3>Shipping Details</h3>
              <div className="shipping-details">
                <p>
                  <strong>Name:</strong>
                  <span>{order.shippingDetails?.name || "N/A"}</span>
                </p>
                <p>
                  <strong>Reg No:</strong>
                  <span>
                    {order.shippingDetails?.registrationNumber || "N/A"}
                  </span>
                </p>
                <p>
                  <strong>Room:</strong>
                  <span>{order.shippingDetails?.roomNumber || "N/A"}</span>
                </p>
                <p>
                  <strong>Address:</strong>
                  <span>{order.shippingDetails?.address || "N/A"}</span>
                </p>
                <p>
                  <strong>Phone:</strong>
                  <span>{order.shippingDetails?.phone || "N/A"}</span>
                </p>
              </div>
            </div>

            {/* Cancel Button */}
            {order.status !== "Cancelled" && (
              <div className="cancel-order-button">
                <button
                  onClick={() => cancelOrder(order._id)}
                  className="cancel-button"
                >
                  Cancel Order
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default MyOrders;
