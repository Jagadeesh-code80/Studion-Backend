const express = require('express');
const router = express.Router();
const contactUsController = require('../controllers/contactUs');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// @route   POST /api/contact
// @desc    Submit a contact request
// @access  Public
router.post('/', contactUsController.createContactRequest);

// @route   GET /api/contact
// @desc    Get all contact requests
// @access  Private (SA)
router.get('/', verifyToken, authorizeRoles('SA'), contactUsController.getAllContactRequests);

// @route   GET /api/contact/:id
// @desc    Get contact request by ID
// @access  Private (SA)
router.get('/:id', verifyToken, authorizeRoles('SA'), contactUsController.getContactRequestById);

// @route   DELETE /api/contact/:id
// @desc    Delete a contact request
// @access  Private (SA)
router.delete('/:id', verifyToken, authorizeRoles('SA'), contactUsController.deleteContactRequest);

module.exports = router;
