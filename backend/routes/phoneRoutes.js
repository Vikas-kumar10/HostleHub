const express = require("express");
const router = express.Router();
const phoneController = require("../controllers/phoneController");


// Routes
router.post("/sellphone", phoneController.uploadImages, phoneController.sellPhone);
router.get("/", phoneController.getAllPhones);
router.get("/:id", phoneController.getPhoneById);
router.delete("/:id", phoneController.deletePhone);

module.exports = router;


