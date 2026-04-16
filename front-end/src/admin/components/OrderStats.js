import React from "react";

const OrderStats = ({ orders }) => {
  const total = orders.length;
  const delivered = orders.filter((o) => o.status === "Delivered").length;
  const pending = orders.filter((o) => o.status === "Pending").length;
  const revenue = orders.reduce((acc, o) => acc + (o.totalPrice || 0), 0);

  return (
    <div className="flex gap-4 mb-6">
      <div className="order-card">
        <h3>Total Orders</h3>
        <p>{total}</p>
      </div>
      <div className="order-card">
        <h3>Total Revenue</h3>
        <p>₹{revenue}</p>
      </div>
      <div className="order-card">
        <h3>Delivered</h3>
        <p>{delivered}</p>
      </div>
      <div className="order-card">
        <h3>Pending</h3>
        <p>{pending}</p>
      </div>
    </div>
  );
};

export default OrderStats;
