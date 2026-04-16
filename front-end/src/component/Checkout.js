import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../css/Checkout.css";

const Checkout = () => {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [shippingDetails, setShippingDetails] = useState({
    name: "",
    registrationNumber: "",
    roomNumber: "",
    address: "",
    phone: "",
  });

  useEffect(() => {
    const selectedProduct = JSON.parse(localStorage.getItem("selectedProduct"));
    const cart = JSON.parse(localStorage.getItem("checkoutCart"));

    if (selectedProduct) {
      setCartItems([selectedProduct]);
      calculateTotal([selectedProduct]);
    } else if (cart && cart.length > 0) {
      setCartItems(cart);
      calculateTotal(cart);
    }
  }, []);

  const calculateTotal = (items) => {
    const total = items.reduce((acc, item) => acc + (item.price || 0), 0);
    setTotalPrice(total);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingDetails({ ...shippingDetails, [name]: value });
  };

  const handlePayment = async () => {
    const { name, registrationNumber, roomNumber, address, phone } = shippingDetails;

    if (!name || !registrationNumber || !roomNumber || !address || !phone) {
      alert("Please fill in all shipping details.");
      return;
    }

    if (totalPrice <= 0) {
      alert("Invalid total price. Cannot proceed with payment.");
      return;
    }

    try {
      const userId = localStorage.getItem("userId") || "guest-user";
      const transactionId = "txn_" + Math.random().toString(36).substring(2, 15);

      const formattedItems = cartItems.map((item) => ({
        name: item.name || item.brand || item.model || "Unnamed Product",
        price: item.price,
      }));

      const orderData = {
        userId,
        transactionId,
        items: formattedItems,
        totalPrice,
        paymentMethod: "PhonePe",
        status: "Pending",
        shippingDetails,
      };

      // Step 1: Create an order in the backend
      await axios.post("http://localhost:5000/api/orders", orderData);

      // Step 2: Create a payment order for PhonePe
      const orderPayload = {
        name,
        mobileNumber: phone,
        amount: totalPrice,
        userId,
        transactionId,
        paymentMethod: "PhonePe",
        items: formattedItems,
      };

      const response = await fetch("http://localhost:5000/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderPayload),
      });

      const data = await response.json();

      // Step 3: Redirect to the payment gateway URL
      if (data?.url) {
        window.location.href = data.url;
      } else {
        alert("Failed to initiate payment. Try again.");
      }
    } catch (error) {
      console.error("❌ Payment Error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <table className="checkout-table">
            <thead>
              <tr>
                <th>S No.</th>
                <th>Product</th>
                <th>Model</th>
                <th>Price (₹)</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{item.brand || item.name}</td>
                  <td>{item.model}</td>
                  <td>₹{item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="shipping-details">
            <h3>Shipping Details</h3>
            <table className="shipping-table">
              <tbody>
                <tr>
                  <td><label>Full Name:</label></td>
                  <td><input type="text" name="name" value={shippingDetails.name} onChange={handleInputChange} /></td>
                </tr>
                <tr>
                  <td><label>Registration No:</label></td>
                  <td><input type="text" name="registrationNumber" value={shippingDetails.registrationNumber} onChange={handleInputChange} /></td>
                </tr>
                <tr>
                  <td><label>Room Number:</label></td>
                  <td><input type="text" name="roomNumber" value={shippingDetails.roomNumber} onChange={handleInputChange} /></td>
                </tr>
                <tr>
                  <td><label>Address:</label></td>
                  <td><input type="text" name="address" value={shippingDetails.address} onChange={handleInputChange} /></td>
                </tr>
                <tr>
                  <td><label>Phone:</label></td>
                  <td><input type="text" name="phone" value={shippingDetails.phone} onChange={handleInputChange} /></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="checkout-summary">
            <h3>Total Price: ₹{totalPrice}</h3>
            <button className="pay-btn" onClick={handlePayment}>
              Proceed to Payment
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Checkout;



