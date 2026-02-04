const express = require('express');
const router = express.Router();
const bannerController = require('../controllers/banners');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// @route   POST /api/banners
// @desc    Create a new banner
// @access  Private (SA)
/* Payload:
{
  "webBanner": "url",
  "webBannerPublicId": "public_id",
  "mobileBanner": "url",
  "mobileBannerPublicId": "public_id",
  "btnText": "View",
  "btnColor": "#000",
  "btnTextClr": "#fff",
  "btnPosition": "middle-center",
  "redirectionLink": "url",
  "fromDate": "2024-01-01",
  "toDate": "2024-02-01",
  "isActive": true
}
*/
router.post('/', verifyToken, authorizeRoles('SA'), bannerController.createBanner);

// @route   GET /api/banners
// @desc    Get all banners
// @access  Public
router.get('/', bannerController.getAllBanners);

// @route   GET /api/banners/:id
// @desc    Get banner by ID
// @access  Public
router.get('/:id', bannerController.getBannerById);

// @route   PUT /api/banners/:id
// @desc    Update a banner
// @access  Private (SA)
/* Payload: Same as POST (all fields optional) */
router.put('/:id', verifyToken, authorizeRoles('SA'), bannerController.updateBanner);

// @route   DELETE /api/banners/:id
// @desc    Delete a banner
// @access  Private (SA)
router.delete('/:id', verifyToken, authorizeRoles('SA'), bannerController.deleteBanner);

module.exports = router;
