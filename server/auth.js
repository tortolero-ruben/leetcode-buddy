const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'grindbuddy_secret_key_change_in_production';
const JWT_EXPIRES_IN = '7d'; // 7 days

// Generate JWT token
const generateToken = (userId) => {
    return jwt.sign({ userId }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};

// Verify JWT token
const verifyToken = (token) => {
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (err) {
        return null;
    }
};

// Auth middleware
const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);

    if (!decoded) {
        return res.status(401).json({ error: 'Invalid or expired token' });
    }

    req.userId = decoded.userId;
    next();
};

// Optional auth - doesn't fail if no token, just sets userId to null
const optionalAuth = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
        const token = authHeader.split(' ')[1];
        const decoded = verifyToken(token);
        if (decoded) {
            req.userId = decoded.userId;
        }
    }

    next();
};

module.exports = {
    generateToken,
    verifyToken,
    authMiddleware,
    optionalAuth,
    JWT_SECRET
};
