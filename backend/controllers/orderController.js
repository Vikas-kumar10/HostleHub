
const Order = require("../models/Order");

//  Create a new order
exports.createOrder = async (req, res) => {
  try {
    const {
      userId,
      transactionId,
      items,
      totalPrice,
      paymentMethod,
      shippingDetails,
    } = req.body;

    //  Validate required fields
    if (
      !userId ||
      !transactionId ||
      !Array.isArray(items) || items.length === 0 ||
      !totalPrice ||
      !paymentMethod ||
      !shippingDetails ||
      typeof shippingDetails !== "object"
    ) {
      return res.status(400).json({ message: "All fields are required and must be valid." });
    }

    //  Create new order instance
    const newOrder = new Order({
      userId,
      transactionId,
      items,
      totalPrice,
      paymentMethod,
      shippingDetails,
      status: "Pending", // default status
    });

    // Save to DB
    const savedOrder = await newOrder.save();

    // ✅ Success response
    res.status(201).json({
      message: "✅ Order created successfully",
      data: savedOrder,
    });
  } catch (err) {
    console.error("🔥 Error creating order:", err.message);
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};

//  Update order status (e.g., Delivered, Cancelled, etc.)
exports.updateOrderStatus = async (req, res) => {
  try {
    const orderId = req.params.id;
    const { status } = req.body;

    //  Validate the status field
    const validStatuses = ["Pending", "Shipped", "Delivered", "Cancelled"];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid or missing status" });
    }

    //  Fetch the order from the database
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    //  Update the order status
    order.status = status;
    await order.save();

    //  Success response
    res.status(200).json({
      message: "✅ Order status updated successfully",
      data: order,
    });
  } catch (err) {
    console.error("🔥 Error updating order status:", err.message);
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};


