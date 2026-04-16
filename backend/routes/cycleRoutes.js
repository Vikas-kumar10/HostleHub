const express = require("express");
const router = express.Router();
const cycleController = require("../controllers/cycleController");

// Routes
router.post("/sellcycle", cycleController.uploadImages, cycleController.listCycle);
router.get("/", cycleController.getCycles);
router.get("/:id", cycleController.getCycleById);
router.delete("/:id", cycleController.deleteCycle);

module.exports = router;
