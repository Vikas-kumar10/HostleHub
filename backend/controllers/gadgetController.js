const Gadget = require("../models/Gadget");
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
  limits: { fileSize: 5 * 1024 * 1024 }, // Limit file size to 5MB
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

// 📌 Add a Gadget Listing (POST /api/gadgets/sellgadget)
exports.sellGadget = async (req, res) => {
  try {
    console.log("Received Data:", req.body);
    console.log("Uploaded Files:", req.files);

    const {
      category, brand, model, price, condition, hostelName, contact, description,
      warranty, negotiable, reason
    } = req.body;

    const imagePaths = req.files?.map((file) => `/uploads/${file.filename}`) || [];

    const newGadget = new Gadget({
      category, brand, model, price, condition, hostelName, contact, description,
      warranty, negotiable, reason, images: imagePaths
    });

    await newGadget.save();
    res.status(201).json({ message: "Gadget listed successfully!", gadget: newGadget });
  } catch (error) {
    console.error("Sell Gadget Error:", error);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

// 📌 Get All Gadgets (GET /api/gadgets)
exports.getAllGadgets = async (req, res) => {
  try {
    const gadgets = await Gadget.find().sort({ createdAt: -1 });
    res.status(200).json(gadgets);
  } catch (error) {
    console.error("Fetch Gadgets Error:", error);
    res.status(500).json({ message: "Failed to fetch gadget listings" });
  }
};

// 📌 Get Gadget by ID (GET /api/gadgets/:id)
exports.getGadgetById = async (req, res) => {
  try {
    const gadget = await Gadget.findById(req.params.id);
    if (!gadget) return res.status(404).json({ message: "Gadget not found" });
    res.status(200).json(gadget);
  } catch (error) {
    console.error("Fetch Gadget by ID Error:", error);
    res.status(500).json({ message: "Error fetching gadget" });
  }
};

// 📌 Delete a Gadget (DELETE /api/gadgets/:id)
exports.deleteGadget = async (req, res) => {
  try {
    const gadget = await Gadget.findById(req.params.id);
    if (!gadget) return res.status(404).json({ message: "Gadget not found" });

    // Delete images from uploads folder
    gadget.images.forEach((imagePath) => {
      const fullPath = path.join(__dirname, "..", imagePath);
      if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);
    });

    await gadget.deleteOne();
    res.status(200).json({ message: "Gadget listing deleted successfully" });
  } catch (error) {
    console.error("Delete Gadget Error:", error);
    res.status(500).json({ message: "Error deleting gadget listing" });
  }
};
