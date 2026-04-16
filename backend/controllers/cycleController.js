const Cycle = require("../models/Cycle");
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

// 📌 Add a Cycle Listing (POST /api/cycles/sellcycle)
exports.listCycle = async (req, res) => {
  try {
    console.log("Received Data:", req.body);
    console.log("Uploaded Files:", req.files);

    const { type, brand, price, condition, hostelName, contact, description } = req.body;

    const imagePaths = req.files?.map((file) => `/uploads/${file.filename}`) || [];

    const newCycle = new Cycle({
      type, brand, price, condition, hostelName, contact, description, images: imagePaths
    });

    await newCycle.save();
    res.status(201).json({ message: "Cycle listed successfully!", cycle: newCycle });
  } catch (error) {
    console.error("List Cycle Error:", error);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

// 📌 Get All Cycles (GET /api/cycles)
exports.getCycles = async (req, res) => {
  try {
    const cycles = await Cycle.find().sort({ createdAt: -1 });
    res.status(200).json(cycles);
  } catch (error) {
    console.error("Fetch Cycles Error:", error);
    res.status(500).json({ message: "Failed to fetch cycle listings" });
  }
};

// 📌 Get Cycle by ID (GET /api/cycles/:id)
exports.getCycleById = async (req, res) => {
  try {
    const cycle = await Cycle.findById(req.params.id);
    if (!cycle) return res.status(404).json({ message: "Cycle not found" });
    res.status(200).json(cycle);
  } catch (error) {
    console.error("Fetch Cycle by ID Error:", error);
    res.status(500).json({ message: "Error fetching cycle" });
  }
};

// 📌 Delete a Cycle (DELETE /api/cycles/:id)
exports.deleteCycle = async (req, res) => {
  try {
    const cycle = await Cycle.findById(req.params.id);
    if (!cycle) return res.status(404).json({ message: "Cycle not found" });

    // Delete images from uploads folder
    cycle.images.forEach((imagePath) => {
      const fullPath = path.join(__dirname, "..", imagePath);
      if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);
    });

    await cycle.deleteOne();
    res.status(200).json({ message: "Cycle listing deleted successfully" });
  } catch (error) {
    console.error("Delete Cycle Error:", error);
    res.status(500).json({ message: "Error deleting cycle listing" });
  }
};