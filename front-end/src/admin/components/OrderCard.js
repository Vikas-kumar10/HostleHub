import React from "react";

const OrderCard = ({ order }) => {
  return (
    <div className="order-card mb-6 p-4 border shadow-lg">
      <div className="order-header flex justify-between">
        <div>
          <h2 className="font-bold">Order ID: {order._id}</h2>
          <p>Placed on: {new Date(order.createdAt).toLocaleString()}</p>
        </div>
        <span
          className={`status-pill ${
            order.status === "Delivered" ? "status-delivered" : "status-pending"
          }`}
        >
          {order.status}
        </span>
      </div>

      {/* Customer Information */}
      <div className="customer-info mt-4">
        <h3 className="font-semibold">Customer Details</h3>
        <p>
          <strong>Name:</strong> {order.user?.name}
        </p>
        <p>
          <strong>Email:</strong> {order.user?.email}
        </p>
        {order.user?.phone && (
          <p>
            <strong>Phone:</strong> {order.user?.phone}
          </p>
        )}
        {order.user?.address && (
          <p>
            <strong>Address:</strong> {order.user?.address}
          </p>
        )}
      </div>

      {/* Shipping Address */}
      <div className="shipping-info mt-4">
        <h3 className="font-semibold">Shipping Address</h3>
        <p>
          <strong>Address:</strong> {order.shippingAddress?.address}
        </p>
        <p>
          <strong>City:</strong> {order.shippingAddress?.city}
        </p>
        <p>
          <strong>State:</strong> {order.shippingAddress?.state}
        </p>
        <p>
          <strong>Postal Code:</strong> {order.shippingAddress?.postalCode}
        </p>
      </div>

      {/* Payment Info */}
      <div className="payment-info mt-4">
        <h3 className="font-semibold">Payment Info</h3>
        <p>
          <strong>Payment Method:</strong> {order.paymentMethod}
        </p>
        <p>
          <strong>Transaction ID:</strong> {order.transactionId}
        </p>
        <p>
          <strong>Total:</strong> ₹{order.totalPrice}
        </p>
      </div>

      {/* Ordered Items */}
      <div className="items-info mt-4">
        <h3 className="font-semibold">Items Ordered</h3>
        <ul>
          {order.items?.map((item, index) => (
            <li key={index}>
              {item.name} x {item.qty} — ₹{item.price}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default OrderCard;
