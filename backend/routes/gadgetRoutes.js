const express = require("express");
const router = express.Router();
const gadgetController = require("../controllers/gadgetController");

// Routes for gadgets
router.post("/sellgadget", gadgetController.uploadImages, gadgetController.sellGadget);  // Add gadget
router.get("/", gadgetController.getAllGadgets);  // Get all gadgets
router.get("/:id", gadgetController.getGadgetById);  // Get gadget by ID
router.delete("/:id", gadgetController.deleteGadget);  // Delete gadget

module.exports = router;
