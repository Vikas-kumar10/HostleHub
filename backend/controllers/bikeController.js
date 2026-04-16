const Bike = require("../models/Bike");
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

// 📌 Add a Bike Listing (POST /api/bike/sellbike)
exports.listBike = async (req, res) => {
  try {
    console.log("Received Data:", req.body);
    console.log("Uploaded Files:", req.files);

    const {
      brand, model, price, condition, hostelName, contact, description,
      engineCapacity, mileage, year, insurance, registrationNumber
    } = req.body;

    const imagePaths = req.files?.map((file) => `/uploads/${file.filename}`) || [];

    const newBike = new Bike({
      brand, model, price, condition, hostelName, contact, description,
      engineCapacity, mileage, year, insurance, registrationNumber, images: imagePaths
    });

    await newBike.save();
    res.status(201).json({ message: "Bike listed successfully!", bike: newBike });
  } catch (error) {
    console.error("Sell Bike Error:", error);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

// 📌 Get All Bikes (GET /api/bike)
exports.getAllBikes = async (req, res) => {
  try {
    const bikes = await Bike.find().sort({ createdAt: -1 });
    res.status(200).json(bikes);
  } catch (error) {
    console.error("Fetch Bikes Error:", error);
    res.status(500).json({ message: "Failed to fetch bike listings" });
  }
};

// 📌 Get Bike by ID (GET /api/bike/:id)
exports.getBikeById = async (req, res) => {
  try {
    const bike = await Bike.findById(req.params.id);
    if (!bike) return res.status(404).json({ message: "Bike not found" });
    res.status(200).json(bike);
  } catch (error) {
    console.error("Fetch Bike by ID Error:", error);
    res.status(500).json({ message: "Error fetching bike" });
  }
};

// 📌 Delete a Bike (DELETE /api/bike/:id)
exports.deleteBike = async (req, res) => {
  try {
    const bike = await Bike.findById(req.params.id);
    if (!bike) return res.status(404).json({ message: "Bike not found" });

    // Delete images from uploads folder
    bike.images.forEach((imagePath) => {
      const fullPath = path.join(__dirname, "..", imagePath);
      if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);
    });

    await bike.deleteOne();
    res.status(200).json({ message: "Bike listing deleted successfully" });
  } catch (error) {
    console.error("Delete Bike Error:", error);
    res.status(500).json({ message: "Error deleting bike listing" });
  }
};
