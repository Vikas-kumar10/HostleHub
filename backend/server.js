const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");


dotenv.config();

// Initialize Express
const app = express();
app.use(express.json()); // Middleware to parse JSON data
app.use(cors({ origin: "http://localhost:3000", credentials: true })); 
app.use("/uploads", express.static("uploads")); 

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI ;
mongoose.connect(MONGO_URI, { 
    useNewUrlParser: true,
    useUnifiedTopology: true 
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => {
    console.error("❌ MongoDB Connection Error:", err);
    process.exit(1);
});

// Import Routes
const authRoutes = require("./routes/auth");
const bikeRoutes = require("./routes/bikeRoutes");
const cycleRoutes = require("./routes/cycleRoutes");
const phoneRoutes = require("./routes/phoneRoutes");
const laptopRoutes = require("./routes/laptopRoutes");
const gadgetRoutes = require("./routes/gadgetRoutes");
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const adminRoutes = require("./routes/adminRoutes");
const orderRoutes = require("./routes/orderRoutes"); 
const paymentRoutes = require("./routes/paymentRoutes"); 

// Use Routes
app.use("/api", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/bikes", bikeRoutes);
app.use("/api/cycles", cycleRoutes);
app.use("/api/phones", phoneRoutes);
app.use("/api/laptop", laptopRoutes);
app.use("/api/gadgets", gadgetRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/orders", orderRoutes); // Ensure the orders route is being used
app.use("/api/payment", paymentRoutes); //  PhonePe Payment Integration

// Basic Request Logger (for debugging purposes)
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Error Handling Middleware
app.use((req, res, next) => {
    const error = new Error("Not Found");
    error.status = 404;
    next(error);
});

// Centralized error handler
app.use((err, req, res, next) => {
    res.status(err.status || 500).json({
        message: err.message || "Server Error",
        stack: process.env.NODE_ENV === "production" ? null : err.stack,
    });
});

// Start Server
const PORT = process.env.PORT ;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));

