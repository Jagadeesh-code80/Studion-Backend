const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviews');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// @route   POST /api/reviews
// @desc    Create a new review
// @access  Public
/* Payload:
{
  "name": "Jane Smith",
  "image": "url",
  "stars": 5,
  "place": "Place Name",
  "description": "Review text",
  "isActive": true
}
*/
router.post('/', reviewController.createReview);

// @route   GET /api/reviews
// @desc    Get all reviews
// @access  Public
router.get('/', reviewController.getAllReviews);

// @route   GET /api/reviews/:id
// @desc    Get review by ID
// @access  Public
router.get('/:id', reviewController.getReviewById);

// @route   PUT /api/reviews/:id
// @desc    Update a review
// @access  Private (SA)
/* Payload: Same as POST (all fields optional) */
router.put('/:id', verifyToken, authorizeRoles('SA'), reviewController.updateReview);

// @route   DELETE /api/reviews/:id
// @desc    Delete a review
// @access  Private (SA)
router.delete('/:id', verifyToken, authorizeRoles('SA'), reviewController.deleteReview);

module.exports = router;
