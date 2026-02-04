const express = require('express');
const router = express.Router();
const galleryController = require('../controllers/gallery');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// @route   POST /api/gallery
// @desc    Add images to gallery (creates multiple documents from array)
// @access  Private (SA)
/* Payload:
{
  "images": [
    { "url": "cloudinary_url", "public_id": "public_id", "module": "services", "servID": "ObjectId (optional)", "subServID": "string (optional)" },
    { "url": "cloudinary_url2", "public_id": "public_id2", "module": "gallery" }
  ]
}
*/
router.post('/', verifyToken, authorizeRoles('SA'), galleryController.addToGallery);

// @route   GET /api/gallery
// @desc    Get gallery images
// @access  Public
// @query   servID (optional), subServID (optional), module (optional)
router.get('/', galleryController.getGallery);

// @route   PUT /api/gallery/:id
// @desc    Update gallery entry
// @access  Private (SA)
/* Payload:
{
  "url": "string (optional)",
  "module": "string (optional)",
  "public_id": "string (optional)",
  "servID": "ObjectId (optional)",
  "subServID": "string (optional)"
}
*/
router.put('/:id', verifyToken, authorizeRoles('SA'), galleryController.updateGallery);

// @route   DELETE /api/gallery/:id
// @desc    Delete single gallery entry by _id (also deletes from Cloudinary)
// @access  Private (SA)
router.delete('/:id', verifyToken, authorizeRoles('SA'), galleryController.deleteFromGallery);

// @route   DELETE /api/gallery/bulk/delete
// @desc    Delete multiple gallery entries by _ids (also deletes from Cloudinary)
// @access  Private (SA)
/* Payload:
{
  "ids": ["_id1", "_id2", "_id3"]
}
*/
router.delete('/bulk/delete', verifyToken, authorizeRoles('SA'), galleryController.deleteMultipleFromGallery);

module.exports = router;
