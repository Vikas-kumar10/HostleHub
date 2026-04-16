const mongoose = require("mongoose");

const gadgetSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
      enum: ["Tablet", "Smartwatch", "Headphones", "Bluetooth Speaker", "Calculator", "Other"],
    },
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
      required: true,
      enum: ["New", "Like New", "Used", "Repair Needed"],
    },
    accessories: {
      type: [String],
      default: [],
    },
    warranty: {
      type: String,
      required: true,
      enum: ["Yes", "No"],
    },
    negotiable: {
      type: String,
      required: true,
      enum: ["Yes", "No"],
    },
    description: {
      type: String,
      required: true,
    },
    reason: {
      type: String,
    },
    hostelName: {
      type: String,
      required: true,
    },
    contact: {
      type: String,
      required: true,
    },
    images: {
      type: [String],
      required: true,  // To store the image URLs
    },
  },
  {
    timestamps: true,
  }
);

const Gadget = mongoose.model("Gadget", gadgetSchema);

module.exports = Gadget;
