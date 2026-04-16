/*---------------OTP ----------- */
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    phone: { type: String, unique: true, required: true },
    department: { type: String, required: true },
    course: { type: String, required: true },
    registrationNumber: {
      type: String,
      unique: true,
      required: true,
      match: /^[0-9]+$/, // 🔹 Only digits allowed
    },
  },
  {
    timestamps: true, // ✅ Adds createdAt and updatedAt automatically
  },
);

module.exports = mongoose.model("User", userSchema);
