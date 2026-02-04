const express = require('express');
const router = express.Router();
const videoController = require('../controllers/videos');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// @route   POST /api/videos
// @desc    Add a new video
// @access  Private (SA)
/* Payload:
{
  "videoID": "8vo3DIU2Izg",
  "title": "Kids Fun Session",
  "servID": "service_id_here",
  "url": "optional_full_url",
  "isActive": true
}
*/
router.post('/', verifyToken, authorizeRoles('SA'), videoController.addVideo);

// @route   GET /api/videos
// @desc    Get all videos
// @access  Public
router.get('/', videoController.getAllVideos);

// @route   GET /api/videos/service/:serviceID
// @desc    Get videos by service ID
// @access  Public
router.get('/service/:serviceID', videoController.getVideosByService);

// @route   GET /api/videos/:id
// @desc    Get video by ID
// @access  Public
router.get('/:id', videoController.getVideoById);

// @route   PUT /api/videos/:id
// @desc    Update a video
// @access  Private (SA)
router.put('/:id', verifyToken, authorizeRoles('SA'), videoController.updateVideo);

// @route   DELETE /api/videos/:id
// @desc    Delete a video
// @access  Private (SA)
router.delete('/:id', verifyToken, authorizeRoles('SA'), videoController.deleteVideo);

module.exports = router;
