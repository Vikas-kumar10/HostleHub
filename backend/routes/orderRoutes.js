const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const { createOrder, updateOrderStatus } = require("../controllers/orderController");

// 🛒 Create a new order
router.post("/", createOrder);

// 🔁 Update order status (
router.put("/update/:id", updateOrderStatus);

//  Cancel an order (sets status to "Cancelled")
router.put("/cancel/:orderId", async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = "Cancelled";
    await order.save();

    res.json({ message: "Order cancelled successfully" });
  } catch (err) {
    console.error("Error cancelling order:", err);
    res.status(500).json({ message: "Failed to cancel order" });
  }
});

//  Get order summary by transaction ID
router.get("/summary/:transactionId", async (req, res) => {
  try {
    const order = await Order.findOne({ transactionId: req.params.transactionId });
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.status(200).json(order);
  } catch (err) {
    console.error("Error fetching order summary:", err);
    res.status(500).json({ message: "Server error" });
  }
});

//  Get all orders for a specific user (My Orders)
router.get("/user-orders/:userId", async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    if (!orders.length) return res.status(404).json({ message: "No orders found" });
    res.json(orders);
  } catch (err) {
    console.error("Error fetching user orders:", err);
    res.status(500).json({ message: "Failed to fetch user orders" });
  }
});

//  Get all orders (for admin dashboard)
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (err) {
    console.error("Error fetching all orders:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;


