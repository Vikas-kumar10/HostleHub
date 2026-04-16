import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../css/Cart.css";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(storedCart);
    calculateTotal(storedCart);
  }, []);

  const calculateTotal = (cart) => {
    const total = cart.reduce(
      (acc, item) => acc + (item.price || 0) * (item.quantity || 1),
      0
    );
    setTotalPrice(total);
  };

  const removeFromCart = (id) => {
    const updatedCart = cartItems.filter((item) => item._id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    calculateTotal(updatedCart);

    if (updatedCart.length === 0) {
      localStorage.removeItem("cart");
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }
  
    localStorage.removeItem("selectedProduct"); // Ensure single product buy data is cleared
    localStorage.setItem("checkoutCart", JSON.stringify(cartItems)); // Save all cart items
    navigate("/checkout"); // Navigate to Checkout.js
  };
  

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="cart-items">
          {cartItems.map((item) => {
            const imageUrl =
              item.images && item.images.length > 0
                ? `http://localhost:5000${item.images[0]}`
                : "/fallback.jpg";

            return (
              <div className="cart-item" key={item._id}>
                <img
                  src={imageUrl}
                  alt={item.brand || "Product"}
                  className="cart-image"
                />
                <div className="cart-details">
                  <h3>{item.brand} {item.model}</h3>
                  <table className="cart-table">
                    <tbody>
                      <tr><td>Price:</td><td>₹{item.price}</td></tr>
                      <tr><td>Condition:</td><td>{item.condition}</td></tr>
                    </tbody>
                  </table>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
          <div className="cart-summary">
            <h3>Total Price: ₹{totalPrice}</h3>
          </div>
          <button className="checkout-btn" onClick={handleCheckout}>
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;

