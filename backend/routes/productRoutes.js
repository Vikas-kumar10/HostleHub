const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const { verifyAdmin } = require("../middleware/authMiddleware"); 

const Bike = require("../models/Bike");
const Cycle = require("../models/Cycle");
const Phone = require("../models/Phone");
const Laptop = require("../models/Laptop");
const Gadget = require("../models/Gadget"); // New Gadget model

const collections = { bikes: Bike, cycles: Cycle, phones: Phone, laptops: Laptop, gadgets: Gadget }; // Added gadgets

//  Get all products
router.get("/all-products", async (req, res) => {
  try {
    const products = await Promise.all([
      Bike.find().lean(),
      Cycle.find().lean(),
      Phone.find().lean(),
      Laptop.find().lean(),
      Gadget.find().lean(), 
    ]);

    const formattedProducts = ["bikes", "cycles", "phones", "laptops", "gadgets"].reduce((acc, key, index) => {
      acc[key] = products[index].map(product => ({ ...product, collectionName: key }));
      return acc;
    }, {});

    res.json(formattedProducts);
  } catch (error) {
    console.error("[ERROR] Fetching products:", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

//  Get a product by ID
router.get("/:id", async (req, res) => {
  try {
    const productId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: "Invalid Product ID format" });
    }

    for (const [collectionName, Model] of Object.entries(collections)) {
      const product = await Model.findById(productId).lean();
      if (product) return res.json({ ...product, collectionName });
    }

    res.status(404).json({ message: "Product not found" });
  } catch (error) {
    console.error("[ERROR] Fetching product by ID:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// Add a new product (Admin Only)
router.post("/add-product", verifyAdmin, async (req, res) => {
  try {
    const { name, price, category, image, collectionName } = req.body;

    if (!name || !price || !category || !image || !collectionName) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (!collections[collectionName]) {
      return res.status(400).json({ message: "Invalid collection name" });
    }

    const Model = collections[collectionName];
    const newProduct = new Model({ name, price, category, image });
    await newProduct.save();

    res.status(201).json({ success: true, message: "Product added successfully!", product: newProduct });
  } catch (error) {
    console.error("[ERROR] Adding product:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

//  Update a product (Admin Only)
router.put("/update-product/:id", verifyAdmin, async (req, res) => {
  try {
    const { name, price, category, image, collectionName } = req.body;
    const productId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: "Invalid Product ID" });
    }

    if (!collections[collectionName]) {
      return res.status(400).json({ message: "Invalid collection name" });
    }

    const Model = collections[collectionName];
    const updatedProduct = await Model.findByIdAndUpdate(productId, { name, price, category, image }, { new: true });

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ success: true, message: "Product updated successfully!", product: updatedProduct });
  } catch (error) {
    console.error("[ERROR] Updating product:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

//  Delete a product (Admin Only)
router.delete("/delete-product/:id", verifyAdmin, async (req, res) => {
  try {
    const productId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: "Invalid Product ID" });
    }

    for (const [collectionName, Model] of Object.entries(collections)) {
      const deletedProduct = await Model.findByIdAndDelete(productId);
      if (deletedProduct) {
        return res.json({ success: true, message: "Product deleted successfully!", collectionName });
      }
    }

    res.status(404).json({ message: "Product not found" });
  } catch (error) {
    console.error("[ERROR] Deleting product:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// Add a new gadget (Admin Only) - For selling gadgets
router.post("/sell-gadget", verifyAdmin, async (req, res) => {
  try {
    const { name, price, category, image, collectionName } = req.body;

    if (!name || !price || !category || !image || !collectionName || collectionName !== "gadgets") {
      return res.status(400).json({ message: "All fields are required and collection name must be 'gadgets'" });
    }

    const GadgetModel = collections["gadgets"];
    const newGadget = new GadgetModel({ name, price, category, image });
    await newGadget.save();

    res.status(201).json({ success: true, message: "Gadget added successfully!", product: newGadget });
  } catch (error) {
    console.error("[ERROR] Selling gadget:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

module.exports = router;



