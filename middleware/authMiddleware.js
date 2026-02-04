const jwt = require('jsonwebtoken');
const User = require('../models/user');

const secretKey = process.env.JWT_SECRET || 'your_secret_key';

// Verify Token Middleware
async function verifyToken(req, res, next) {
    const authHeader = req.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Token is required' });
    }

    const token = authHeader.split(' ')[1];

    try {
        // Verify token
        const decoded = jwt.verify(token, secretKey);

        // Find user
        const user = await User.findById(decoded.id).select('-password');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        req.user = user;
        next();
    } catch (err) {
        console.error('Token verification failed:', err.message);
        return res.status(403).json({ message: 'Invalid or expired token' });
    }
}

// Role Authorization Middleware
function authorizeRoles(...roles) {
    return (req, res, next) => {
        if (!roles.includes(req.user.roleName)) {
            return res.status(403).json({ message: 'Access denied: Unauthorized role' });
        }
        next();
    };
}

module.exports = { verifyToken, authorizeRoles };
