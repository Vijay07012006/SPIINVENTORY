const jwt = require('jsonwebtoken');

// User auth middleware
const userAuth = (req, res, next) => {
  try {
    if(typeof process.env.JWT_SECRET!=="string"||process.env.JWT_SECRET.length<32)return res.status(503).json({success:false,message:"Authentication unavailable."});
    const authHeader = req.headers.authorization;
    const cookieToken = req.cookies?.userToken;
    
    const token = authHeader?.startsWith('Bearer ') 
      ? authHeader.split(' ')[1] 
      : cookieToken;

    if (!token) {
      return res.status(401).json({ success: false, message: 'Access denied. No token provided.' });
    }

    
    const decoded = jwt.verify(token, process.env.JWT_SECRET,{algorithms:["HS256"]});
    
    if (decoded.role !== 'user') {
      return res.status(403).json({ success: false, message: 'Access denied. Not a user token.' });
    }

    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid or expired token.' });
  }
};

// Admin auth middleware
const adminAuth = (req, res, next) => {
  try {
    if(typeof process.env.JWT_SECRET!=="string"||process.env.JWT_SECRET.length<32)return res.status(503).json({success:false,message:"Authentication unavailable."});
    const authHeader = req.headers.authorization;
    const cookieToken = req.cookies?.adminToken;

    const token = authHeader?.startsWith('Bearer ')
      ? authHeader.split(' ')[1]
      : cookieToken;

    if (!token) {
      return res.status(401).json({ success: false, message: 'Access denied. No admin token.' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET,{algorithms:["HS256"]});

    if (decoded.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied. Admin only.' });
    }

    req.admin = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid or expired admin token.' });
  }
};

module.exports = { userAuth, adminAuth };
