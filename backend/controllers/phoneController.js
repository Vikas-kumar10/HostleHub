const Phone = require("../models/Phone");
const multer = require("multer");
const fs = require("fs");
const path = require("path");

// Ensure uploads folder exists
const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer Storage Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png/;
    const isValid = allowedTypes.test(path.extname(file.originalname).toLowerCase()) && 
                    allowedTypes.test(file.mimetype);
    isValid ? cb(null, true) : cb(new Error("Only images (JPEG, JPG, PNG) are allowed!"));
  },
});

// Middleware for file uploads
exports.uploadImages = (req, res, next) => {
  upload.array("images", 5)(req, res, (err) => {
    if (err) return res.status(400).json({ message: err.message });
    next();
  });
};

// 📌 Add a Phone Listing (POST /api/phones/sellphone)
exports.sellPhone = async (req, res) => {
  try {
    console.log("Received Data:", req.body);
    console.log("Uploaded Files:", req.files);

    const {
      brand, model, price, condition, storage, batteryHealth, screenCondition,
      accessories, warranty, negotiable, reason, purchaseDate, hostelName,
      contact, description
    } = req.body;

    const imagePaths = req.files?.map((file) => `/uploads/${file.filename}`) || [];

    const newPhone = new Phone({
      brand,
      model,
      price,
      condition,
      storage,
      batteryHealth,
      screenCondition,
      accessories: Array.isArray(accessories) 
        ? accessories 
        : (accessories ? accessories.split(",").map(item => item.trim()) : []),
      warranty,
      negotiable,
      reason,
      purchaseDate: purchaseDate ? new Date(purchaseDate) : null,
      hostelName,
      contact,
      description,
      images: imagePaths
    });
    

    await newPhone.save();
    res.status(201).json({ message: "Phone listed successfully!", phone: newPhone });
  } catch (error) {
    console.error("Sell Phone Error:", error);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

// 📌 Get All Phones (GET /api/phones)
exports.getAllPhones = async (req, res) => {
  try {
    const phones = await Phone.find().sort({ createdAt: -1 });
    res.status(200).json(phones);
  } catch (error) {
    console.error("Fetch Phones Error:", error);
    res.status(500).json({ message: "Failed to fetch phone listings" });
  }
};

// 📌 Get Phone by ID (GET /api/phones/:id)
exports.getPhoneById = async (req, res) => {
  try {
    const phone = await Phone.findById(req.params.id);
    if (!phone) return res.status(404).json({ message: "Phone not found" });
    res.status(200).json(phone);
  } catch (error) {
    console.error("Fetch Phone by ID Error:", error);
    res.status(500).json({ message: "Error fetching phone" });
  }
};

// 📌 Delete a Phone (DELETE /api/phones/:id)
exports.deletePhone = async (req, res) => {
  try {
    const phone = await Phone.findById(req.params.id);
    if (!phone) return res.status(404).json({ message: "Phone not found" });

    // Delete images from uploads folder
    phone.images.forEach((imagePath) => {
      const fullPath = path.join(__dirname, "..", imagePath);
      if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);
    });

    await phone.deleteOne();
    res.status(200).json({ message: "Phone listing deleted successfully" });
  } catch (error) {
    console.error("Delete Phone Error:", error);
    res.status(500).json({ message: "Error deleting phone listing" });
  }
};