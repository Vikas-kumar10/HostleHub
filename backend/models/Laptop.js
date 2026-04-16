const mongoose = require("mongoose");

const LaptopSchema = new mongoose.Schema({
  brand: String,
  model: String,
  price: Number,
  condition: String,
  hostelName: String,
  contact: String,
  description: String,
  processor: String,
  ram: String,
  storage: String,
  graphicsCard: String,
  batteryHealth: String,
  operatingSystem: String,
  warranty: String,
  purchaseDate: Date,
  billAvailable: String,
  chargerIncluded: String,
  images: [String],
}, { timestamps: true });

module.exports = mongoose.model("Laptop", LaptopSchema);
