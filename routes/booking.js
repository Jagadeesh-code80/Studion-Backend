const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/booking');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// @route   POST /api/bookings
// @desc    Create a new booking
// @access  Public
router.post('/', bookingController.createBooking);

// @route   GET /api/bookings
// @desc    Get all bookings
// @access  Private (SA)
router.get('/', verifyToken, authorizeRoles('SA'), bookingController.getAllBookings);

// @route   GET /api/bookings/:id
// @desc    Get booking by ID
// @access  Private (SA)
router.get('/:id', verifyToken, authorizeRoles('SA'), bookingController.getBookingById);

// @route   PUT /api/bookings/:id
// @desc    Update a booking
// @access  Private (SA)
router.put('/:id', verifyToken, authorizeRoles('SA'), bookingController.updateBooking);

// @route   DELETE /api/bookings/:id
// @desc    Delete a booking
// @access  Private (SA)
router.delete('/:id', verifyToken, authorizeRoles('SA'), bookingController.deleteBooking);

module.exports = router;
