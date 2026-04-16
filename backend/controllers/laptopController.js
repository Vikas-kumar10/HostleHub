const Laptop = require("../models/Laptop");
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

// 📌 Add a Laptop Listing (POST /api/laptops/selllaptop)
exports.sellLaptop = async (req, res) => {
  try {
    console.log("Received Data:", req.body);
    console.log("Uploaded Files:", req.files);

    const {
      brand, model, price, condition, hostelName, contact, description,
      processor, ram, storage, graphicsCard, batteryHealth, operatingSystem,
      warranty, purchaseDate, billAvailable, chargerIncluded
    } = req.body;

    const imagePaths = req.files?.map((file) => `/uploads/${file.filename}`) || [];

    const newLaptop = new Laptop({
      brand, model, price, condition, hostelName, contact, description,
      processor, ram, storage, graphicsCard, batteryHealth, operatingSystem,
      warranty, purchaseDate: purchaseDate ? new Date(purchaseDate) : null,
      billAvailable, chargerIncluded, images: imagePaths
    });

    await newLaptop.save();
    res.status(201).json({ message: "Laptop listed successfully!", laptop: newLaptop });
  } catch (error) {
    console.error("Sell Laptop Error:", error);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

// 📌 Get All Laptops (GET /api/laptops)
exports.getAllLaptops = async (req, res) => {
  try {
    const laptops = await Laptop.find().sort({ createdAt: -1 });
    res.status(200).json(laptops);
  } catch (error) {
    console.error("Fetch Laptops Error:", error);
    res.status(500).json({ message: "Failed to fetch laptop listings" });
  }
};

// 📌 Get Laptop by ID (GET /api/laptops/:id)
exports.getLaptopById = async (req, res) => {
  try {
    const laptop = await Laptop.findById(req.params.id);
    if (!laptop) return res.status(404).json({ message: "Laptop not found" });
    res.status(200).json(laptop);
  } catch (error) {
    console.error("Fetch Laptop by ID Error:", error);
    res.status(500).json({ message: "Error fetching laptop" });
  }
};

// 📌 Delete a Laptop (DELETE /api/laptops/:id)
exports.deleteLaptop = async (req, res) => {
  try {
    const laptop = await Laptop.findById(req.params.id);
    if (!laptop) return res.status(404).json({ message: "Laptop not found" });

    // Delete images from uploads folder
    laptop.images.forEach((imagePath) => {
      const fullPath = path.join(__dirname, "..", imagePath);
      if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);
    });

    await laptop.deleteOne();
    res.status(200).json({ message: "Laptop listing deleted successfully" });
  } catch (error) {
    console.error("Delete Laptop Error:", error);
    res.status(500).json({ message: "Error deleting laptop listing" });
  }
};
