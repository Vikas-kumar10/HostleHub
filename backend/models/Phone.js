const mongoose = require("mongoose");

const phoneSchema = new mongoose.Schema(
  {
    brand: String,
    model: String,
    price: Number,
    condition: String,
    storage: String,
    batteryHealth: String,
    screenCondition: String,
    accessories: [String],
    warranty: String,
    negotiable: String,
    reason: String,
    purchaseDate: Date,
    hostelName: String,
    contact: String,
    description: String,
    images: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Phone", phoneSchema);
