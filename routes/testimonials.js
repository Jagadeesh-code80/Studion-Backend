const express = require('express');
const router = express.Router();
const testimonialController = require('../controllers/testimonials');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// @route   POST /api/testimonials
// @desc    Add a new testimonial
// @access  Private (SA)
/* Payload:
{
  "name": "Priya & Rahul Sharma",
  "role": "Wedding Clients",
  "content": "Our wedding photos exceeded every expectation...",
  "rating": 5,
  "image": "url",
  "publicImageID": "cloudinary_id",
  "servID": "optional_service_id_here",
  "isActive": true
}
*/
router.post('/', verifyToken, authorizeRoles('SA'), testimonialController.addTestimonial);

// @route   GET /api/testimonials
// @desc    Get all testimonials
// @access  Public
router.get('/', testimonialController.getAllTestimonials);

// @route   GET /api/testimonials/:id
// @desc    Get testimonial by ID
// @access  Public
router.get('/:id', testimonialController.getTestimonialById);

// @route   PUT /api/testimonials/:id
// @desc    Update a testimonial
// @access  Private (SA)
router.put('/:id', verifyToken, authorizeRoles('SA'), testimonialController.updateTestimonial);

// @route   DELETE /api/testimonials/:id
// @desc    Delete a testimonial
// @access  Private (SA)
router.delete('/:id', verifyToken, authorizeRoles('SA'), testimonialController.deleteTestimonial);

module.exports = router;
