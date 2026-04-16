import React, { useEffect, useState, useRef } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import "../css/PaymentSuccess.css";

const PaymentSuccess = () => {
  const location = useLocation();
  const contentRef = useRef();
  const queryParams = new URLSearchParams(location.search);
  const transactionId = queryParams.get("transactionId");
  const amount = queryParams.get("amount");
  const paymentMethod = queryParams.get("paymentMethod");

  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      if (transactionId) {
        try {
          const res = await axios.get(
            `http://localhost:5000/api/orders/summary/${transactionId}`
          );

          // Check if the response is JSON
          const contentType = res.headers["content-type"];
          if (contentType && contentType.includes("application/json")) {
            if (res.data) {
              setOrder(res.data);
            } else {
              setError("Order not found.");
            }
          } else {
            setError("Received an unexpected response format.");
          }
        } catch (err) {
          console.error("Error fetching order:", err);
          setError("Failed to fetch order summary.");
        }
      } else {
        setError("Transaction ID is missing.");
      }
    };
    fetchOrder();
  }, [transactionId]);

  const downloadPDF = () => {
    const input = contentRef.current;
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("OrderSummary.pdf");
    });
  };

  if (error) {
    return <div style={{ color: "red", padding: "20px" }}>{error}</div>;
  }

  if (!order) return <p>Loading order summary...</p>;

  const items = Array.isArray(order.items) ? order.items : [];

  return (
    <div className="payment-container" ref={contentRef}>
      <h2>🎉 Payment Successful!</h2>
      <h3>🧾 Order Summary</h3>

      <table>
        <tbody>
          <tr>
            <td><strong>Transaction ID:</strong></td>
            <td>{order.transactionId}</td>
          </tr>
          <tr>
            <td><strong>Amount Paid:</strong></td>
            <td>₹{amount}</td>
          </tr>
          <tr>
            <td><strong>Payment Method:</strong></td>
            <td>{paymentMethod}</td>
          </tr>
          <tr>
            <td><strong>Status:</strong></td>
            <td>{order.status}</td>
          </tr>
          <tr>
            <td><strong>Order Date:</strong></td>
            <td>{new Date(order.createdAt).toLocaleString()}</td>
          </tr>
        </tbody>
      </table>

      <h4>Items Ordered</h4>

      {items.length === 0 ? (
        <p>No items in this order.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Product Name</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={item._id || item.name}>
                <td>{index + 1}</td>
                <td>{item.name}</td>
                <td>₹{item.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Using a button instead of an <a> tag for accessibility */}
      <button
        className="download-btn"
        onClick={downloadPDF}
      >
        📄 Download PDF
      </button>
      <br />
    
      <a href="/ProductList" className="back-link">🔙 Go Back</a>
      <a href="/my-orders" className="back-link">📦 View My Orders</a>

     
    </div>
  );
};

export default PaymentSuccess;




















/*
// PaymentSuccess.js
import React from 'react';
import { useLocation } from 'react-router-dom';

const PaymentSuccess = () => {
    const location = useLocation();
    const { transactionId, amount, paymentMethod } = new URLSearchParams(location.search);

    return (
        <div>
            <h1>🎉 Payment Successful!</h1>
            <p>Transaction ID: {transactionId}</p>
            <p>Amount Paid: ₹{amount}</p>
            <p>Payment Method: {paymentMethod}</p>
        </div>
    );
};

export default PaymentSuccess;
*/
