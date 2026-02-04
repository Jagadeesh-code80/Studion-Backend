const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');
const ImageUpload = require('../models/image_upload');
require('dotenv').config();

// Configuration
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// Storage
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'learning_uploads',
        allowed_formats: ['jpg', 'png', 'jpeg', 'webp'],
    },
});

const upload = multer({ storage: storage });

const uploadSingleImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ status: 400, success: false, message: 'No image uploaded' });
        }

        const imageData = {
            url: req.file.path,
            public_id: req.file.filename
        };

        res.status(201).json({
            status: 201,
            success: true,
            message: 'Image uploaded successfully',
            data: imageData
        });
    } catch (error) {
        res.status(500).json({ status: 500, success: false, message: 'Error uploading image', error: error.message });
    }
};

const uploadImages = async (req, res) => {
    try {
        // When using upload.fields(), files are in req.files.images
        const files = req.files && req.files.images ? req.files.images : [];

        if (!files || files.length === 0) {
            return res.status(400).json({ status: 400, success: false, message: 'No images uploaded' });
        }

        const imageDetails = [];
        for (const file of files) {
            imageDetails.push({
                url: file.path,
                public_id: file.filename
            });
        }

        res.status(201).json({
            status: 201,
            success: true,
            message: `${imageDetails.length} image(s) uploaded successfully`,
            data: imageDetails
        });
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ status: 500, success: false, message: 'Error uploading images', error: error.message });
    }
};

const deleteImage = async (req, res) => {
    try {
        const { id } = req.params;
        const { public_id } = req.body;

        if (!id || !public_id) {
            return res.status(400).json({ status: 400, success: false, message: 'Document ID and Public ID are required' });
        }

        // 1. Delete from Cloudinary
        await cloudinary.uploader.destroy(public_id);

        // 2. Remove from MongoDB
        const updatedDoc = await ImageUpload.findByIdAndUpdate(
            id,
            { $pull: { images: { public_id: public_id } } },
            { new: true }
        );

        if (!updatedDoc) {
            return res.status(404).json({ status: 404, success: false, message: 'Document not found' });
        }

        res.status(200).json({
            status: 200,
            success: true,
            message: 'Image deleted successfully',
            data: updatedDoc
        });
    } catch (error) {
        res.status(500).json({ status: 500, success: false, message: 'Error deleting image', error: error.message });
    }
};

module.exports = {
    upload,
    uploadSingleImage,
    uploadImages,
    deleteImage
};