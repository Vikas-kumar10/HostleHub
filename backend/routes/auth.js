const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const speakeasy = require("speakeasy");
const User = require("../models/User");
const Otp = require("../models/Otp");
require("dotenv").config();

const router = express.Router();

//  1️⃣ Nodemailer Transporter (Email Setup)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// 2️⃣ User Signup Route
router.post("/signup", async (req, res) => {
  try {
    const { name, email, registrationNumber, phone, department, course } = req.body;

    // 🔹 Check if User Already Exists
    const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    // 🔹 Hash Password
    
    // const salt = await bcrypt.genSalt(10);
    // const hashedPassword = await bcrypt.hash(password, salt);

    // 🔹 Create & Save New User
    const newUser = new User({ name, email,registrationNumber, phone, department, course });
    await newUser.save();

    console.log("✅ New User Registered:", email);
    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    console.error("❌ Signup Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ 3️⃣ Send OTP for Login
router.post("/send-otp", async (req, res) => {
  try {
    const { emailOrPhone } = req.body;
    console.log("📩 OTP Request Received For:", emailOrPhone);

    // 🔹 Check if User Exists
    const user = await User.findOne({ $or: [{ email: emailOrPhone }, { phone: emailOrPhone }] });
    if (!user) {
      return res.status(400).json({ error: "User not found" });
    }

    // 🔹 Generate 6-Digit OTP
    const otp = speakeasy.totp({
      secret: process.env.OTP_SECRET,
      digits: 6,
      step: 300, // Valid for 5 min
    });

    console.log("🔢 Generated OTP:", otp);

    // 🔹 Save OTP in Database (Replace Old One)
    await Otp.findOneAndUpdate(
      { emailOrPhone },
      { otp, createdAt: new Date() },
      { upsert: true, new: true }
    );

    // 🔹 Send OTP via Email
    if (user.email) {
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: user.email,
        subject: "Your OTP Code",
        text: `Your OTP is ${otp}. It is valid for 5 minutes.`,
      };

      await transporter.sendMail(mailOptions);
      console.log("📨 OTP Sent To:", user.email);
    } else {
      console.error("❌ User Email Not Found!");
      return res.status(400).json({ error: "User email not found" });
    }

    res.status(200).json({ message: "OTP sent successfully" });
  } catch (err) {
    console.error("❌ OTP Sending Error:", err);
    res.status(500).json({ error: "Failed to send OTP" });
  }
});

// 4️⃣ Verify OTP & Login
router.post("/verify-otp", async (req, res) => {
  try {
    const { emailOrPhone, otp } = req.body;
    console.log(" Verifying OTP For:", emailOrPhone);

    // 🔹 Check OTP in Database
    const otpRecord = await Otp.findOne({ emailOrPhone });
    if (!otpRecord) {
      return res.status(400).json({ error: "OTP expired or not found" });
    }

    if (otpRecord.otp !== otp) {
      return res.status(400).json({ error: "Invalid OTP" });
    }

    // 🔹 Find User
    const user = await User.findOne({ $or: [{ email: emailOrPhone }, { phone: emailOrPhone }] });
    if (!user) {
      return res.status(400).json({ error: "User not found" });
    }

    // 🔹 Generate JWT Token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });

    // 🔹 Delete OTP After Verification
    await Otp.deleteOne({ emailOrPhone });
    console.log(" OTP Verified & Deleted for:", emailOrPhone);

    res.status(200).json({ message: "OTP verified", token, userId: user._id });
  } catch (err) {
    console.error(" OTP Verification Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;



