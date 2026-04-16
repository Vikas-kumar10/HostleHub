// middleware/authMiddleware.js

const verifyAdmin = (req, res, next) => {
    // Dummy admin verification for now
    // You can replace this with token/session-based auth later
    const isAdmin = true;
  
    if (!isAdmin) {
      return res.status(403).json({ message: "Access denied. Admins only." });
    }
  
    next();
  };
  
  module.exports = { verifyAdmin };
  