
const mongoose = require("mongoose");

const bikeSchema = new mongoose.Schema({
  brand: {
    type: String,
    required: true,
  },
  model: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  condition: {
    type: String,
    enum: ["New", "Like New", "Good", "Used", "Repair Needed"],
    required: true,
  },
  hostelName: {
    type: String,
    required: true,
  },
  contact: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  engineCapacity: {
    type: Number,
    required: true,
  },
  mileage: {
    type: Number,
    required: true,
  },
  year: {
    type: Number,
    required: true,
  },
  insurance: {
    type: String,
    required: true,
  },
  registrationNumber: {
    type: String,
    required: true,
    unique: true,
  },
  images: [
    {
      type: String, // Image URLs (stored in cloud storage or locally)
      required: true,
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Bike", bikeSchema);
