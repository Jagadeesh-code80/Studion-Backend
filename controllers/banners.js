const mongoose = require('mongoose');
const Banner = require('../models/banners');
const cloudinary = require('cloudinary').v2;
require('dotenv').config();

// Cloudinary Configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Create banner
exports.createBanner = async (req, res) => {
  try {
    const {
      webBanner,
      webBannerPublicId,
      mobileBanner,
      mobileBannerPublicId,
      btnText,
      btnColor,
      btnPosition,
      redirectionLink,
      btnTextClr,
      fromDate,
      toDate,
      isActive
    } = req.body;

    if (!webBanner || !webBannerPublicId || !mobileBanner || !mobileBannerPublicId || !fromDate || !toDate) {
      return res.status(400).json({
        success: false,
        message: 'Required fields: webBanner, webBannerPublicId, mobileBanner, mobileBannerPublicId, fromDate, toDate'
      });
    }

    const banner = new Banner({
      webBanner,
      webBannerPublicId,
      mobileBanner,
      mobileBannerPublicId,
      btnText,
      btnColor,
      btnPosition,
      redirectionLink,
      fromDate,
      btnTextClr,
      toDate,
      isActive
    });

    await banner.save();

    res.status(201).json({
      success: true,
      message: 'Banner created successfully',
      data: banner
    });
  } catch (error) {
    console.error('Create banner error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message
    });
  }
};

// Get all banners
exports.getAllBanners = async (req, res) => {
  try {
    const banners = await Banner.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: banners
    });
  } catch (error) {
    console.error('Get banners error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message
    });
  }
};

// Get banner by ID
exports.getBannerById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid banner ID'
      });
    }

    const banner = await Banner.findById(id);
    if (!banner) {
      return res.status(404).json({
        success: false,
        message: 'Banner not found'
      });
    }

    res.status(200).json({
      success: true,
      data: banner
    });
  } catch (error) {
    console.error('Get banner error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message
    });
  }
};

// Update banner
exports.updateBanner = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      webBanner,
      webBannerPublicId,
      mobileBanner,
      mobileBannerPublicId,
      btnText,
      btnColor,
      btnTextClr,
      btnPosition,
      redirectionLink,
      fromDate,
      toDate,
      isActive
    } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid banner ID'
      });
    }

    // Find existing banner for cleanup
    const existingBanner = await Banner.findById(id);
    if (!existingBanner) {
      return res.status(404).json({
        success: false,
        message: 'Banner not found'
      });
    }

    // If webBannerPublicId is changed, delete the old image from Cloudinary
    if (webBannerPublicId && webBannerPublicId !== existingBanner.webBannerPublicId) {
      try {
        await cloudinary.uploader.destroy(existingBanner.webBannerPublicId);
      } catch (err) {
        console.error(`Failed to delete old webBanner ${existingBanner.webBannerPublicId} from Cloudinary:`, err);
      }
    }

    // If mobileBannerPublicId is changed, delete the old image from Cloudinary
    if (mobileBannerPublicId && mobileBannerPublicId !== existingBanner.mobileBannerPublicId) {
      try {
        await cloudinary.uploader.destroy(existingBanner.mobileBannerPublicId);
      } catch (err) {
        console.error(`Failed to delete old mobileBanner ${existingBanner.mobileBannerPublicId} from Cloudinary:`, err);
      }
    }

    const updatedBanner = await Banner.findByIdAndUpdate(
      id,
      {
        webBanner,
        webBannerPublicId,
        mobileBanner,
        mobileBannerPublicId,
        btnText,
        btnColor,
        btnTextClr,
        btnPosition,
        redirectionLink,
        fromDate,
        toDate,
        isActive
      },
      { new: true, runValidators: true }
    );

    if (!updatedBanner) {
      return res.status(404).json({
        success: false,
        message: 'Banner not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Banner updated successfully',
      data: updatedBanner
    });
  } catch (error) {
    console.error('Update banner error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message
    });
  }
};

// Delete banner
exports.deleteBanner = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid banner ID'
      });
    }

    const banner = await Banner.findById(id);

    if (!banner) {
      return res.status(404).json({
        success: false,
        message: 'Banner not found'
      });
    }

    // Delete images from Cloudinary
    try {
      await cloudinary.uploader.destroy(banner.webBannerPublicId);
      await cloudinary.uploader.destroy(banner.mobileBannerPublicId);
    } catch (err) {
      console.error(`Failed to delete banner images from Cloudinary:`, err);
    }

    // Delete from MongoDB
    await Banner.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: 'Banner deleted successfully'
    });
  } catch (error) {
    console.error('Delete banner error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message
    });
  }
};
