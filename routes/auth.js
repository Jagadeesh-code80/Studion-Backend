const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth');

const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// @route   POST /api/auth/register
// @desc    Register user
// @access  Public
/* Payload:
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phoneNumber": "9876543210",
  "password": "password123",
  "roleName": "SA"
}
*/
router.post('/register', authController.register);

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
/* Payload:
{
  "identifier": "john@example.com", 
  "password": "password123"
}
*/
router.post('/login', authController.login);

// @route   GET /api/auth/me
// @desc    Get current user profile
// @access  Private
router.get('/me', verifyToken, authController.getMe);

// @route   GET /api/auth/users
// @desc    Get all users
// @access  Private (SA)
router.get('/users', verifyToken, authorizeRoles('SA'), authController.getAllUsers);

module.exports = router;
