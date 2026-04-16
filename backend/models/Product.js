

/*----------------------------------------------- */
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  brand: String,
  model: String,
  category: String, // Bike, Cycle, Phone, Laptop
  price: Number,
  images: [String], // Array of image URLs
  description: String,
});

const Product = mongoose.model("Product", productSchema);
module.exports = Product;
