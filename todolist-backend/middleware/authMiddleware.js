const jwt = require('jsonwebtoken');

// Middleware to verify JWT token
const authMiddleware = (req, res, next) => {
  try {
    // Get token from request header
    const token = req.headers.authorization?.split(' ')[1]; // Format: "Bearer TOKEN"
    
    if (!token) {
      return res.status(401).json({ 
        message: 'Authentication failed! No token provided.' 
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Attach user info to request object
    req.userId = decoded.userId;
    
    // Continue to next middleware/controller
    next();
    
  } catch (error) {
    return res.status(401).json({ 
      message: 'Authentication failed! Invalid or expired token.' 
    });
  }
};

module.exports = authMiddleware;
