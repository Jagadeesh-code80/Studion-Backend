const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/services');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// @route   POST /api/services
// @desc    Create a new service
// @access  Private (SA)
/* Payload:
{
  "name": "Service Name",
  "subText": "Sub Text",
  "description": "Description",
  "subServices": [{ "name": "Sub 1", "description": "Desc 1" }],
  "cardImage": "url",
  "cardImagePublicID": "id1",
  "breadcrumbImage": "url",
  "breadcrumbImagePublicID": "id2",
  "youtubeLinks": ["url"],
  "isActive": true
}
*/
router.post('/', verifyToken, authorizeRoles('SA'), serviceController.createService);

// @route   GET /api/services
// @desc    Get all services
// @access  Public
router.get('/', serviceController.getAllServices);

// @route   GET /api/services/:id
// @desc    Get service by ID
// @access  Public
router.get('/:id', serviceController.getServiceById);

// @route   PUT /api/services/:id
// @desc    Update a service
// @access  Private (SA)
/* Payload: Same as POST (all fields optional) */
router.put('/:id', verifyToken, authorizeRoles('SA'), serviceController.updateService);

// @route   DELETE /api/services/:id
// @desc    Delete a service
// @access  Private (SA)
router.delete('/:id', verifyToken, authorizeRoles('SA'), serviceController.deleteService);

module.exports = router;
