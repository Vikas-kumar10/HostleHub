const Laptop = require("../models/Laptop");
const Bike = require("../models/Bike");
const Cycle = require("../models/Cycle");
const Phone = require("../models/Phone");
const Gadget = require("../models/Gadget"); // ✅ Import Gadget model

// Fetch all products
exports.getAllProducts = async (req, res) => {
  try {
    const laptops = await Laptop.find();
    const bikes = await Bike.find();
    const cycles = await Cycle.find();
    const phones = await Phone.find();
    const gadgets = await Gadget.find(); // ✅ Fetch gadgets

    res.json({ laptops, bikes, cycles, phones, gadgets }); // ✅ Include gadgets in response
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ message: "Server error" });
  }
};


