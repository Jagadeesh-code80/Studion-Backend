const express = require('express');
const router = express.Router();
const imageUploadController = require('../controllers/image_upload');

// @route   POST /api/images/upload-single
// @desc    Upload a single image to cloudinary
// @access  Public
/* Payload: (form-data)
   image: File
*/
router.post('/upload-single', imageUploadController.upload.single('image'), imageUploadController.uploadSingleImage);

// @route   POST /api/images/upload-multiple
// @desc    Upload multiple images to cloudinary
// @access  Public (or Private if middleware added)
/* Payload: (form-data)
   images: File[] (max 10)
*/
router.post('/upload-multiple', imageUploadController.upload.fields([{ name: 'images', maxCount: 10 }]), imageUploadController.uploadImages);

// @route   DELETE /api/images/delete-image/:id
// @desc    Delete image from cloudinary and MongoDB
// @access  Public
/* Payload: (json)
{
  "public_id": "String"
}
*/
router.delete('/delete-image/:id', imageUploadController.deleteImage);

module.exports = router;
