const express = require("express");
const router = express.Router();
const bikeController = require("../controllers/bikeController");

// Routes
router.post("/sellbike", bikeController.uploadImages, bikeController.listBike);
router.get("/", bikeController.getAllBikes);
router.get("/:id", bikeController.getBikeById);
router.delete("/:id", bikeController.deleteBike);

module.exports = router;
