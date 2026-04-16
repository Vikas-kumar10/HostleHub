const express = require("express");
const router = express.Router();
const laptopController = require("../controllers/laptopController");

// Routes
router.post("/selllaptop", laptopController.uploadImages, laptopController.sellLaptop);
router.get("/", laptopController.getAllLaptops);
router.get("/:id", laptopController.getLaptopById);
router.delete("/:id", laptopController.deleteLaptop);

module.exports = router;
