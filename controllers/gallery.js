const Gallery = require('../models/gallery');
const mongoose = require('mongoose');
const cloudinary = require('cloudinary').v2;
require('dotenv').config();

// Cloudinary Configuration
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// Add images to Gallery (accepts array of objects, creates multiple documents)
exports.addToGallery = async (req, res) => {
    try {
        const { images } = req.body;

        // Validate images - should be array of objects with url, module, public_id
        if (!images || !Array.isArray(images) || images.length === 0) {
            return res.status(400).json({ success: false, message: 'Required: images (array of objects with url, module, public_id)' });
        }

        // Validate each image object
        for (const img of images) {
            if (!img.url || !img.public_id || !img.module) {
                return res.status(400).json({ success: false, message: 'Each image must have url, module and public_id' });
            }
        }

        // Create multiple gallery documents
        const galleryEntries = await Gallery.insertMany(images);

        res.status(201).json({
            success: true,
            message: `${galleryEntries.length} image(s) added to gallery successfully`,
            data: galleryEntries
        });
    } catch (error) {
        console.error('Add to gallery error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Get Gallery images
exports.getGallery = async (req, res) => {
    try {
        const { servID, subServID, module } = req.query;
        let query = {};

        if (servID) {
            if (!mongoose.Types.ObjectId.isValid(servID)) {
                return res.status(400).json({ success: false, message: 'Invalid service ID' });
            }
            query.servID = servID;
        }

        if (subServID) {
            query.subServID = subServID;
        }

        if (module) {
            query.module = module;
        }

        const gallery = await Gallery.find(query).populate('servID', 'name').sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: gallery
        });
    } catch (error) {
        console.error('Get gallery error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Update Gallery entry
exports.updateGallery = async (req, res) => {
    try {
        const { id } = req.params;
        const { url, module, public_id, servID, subServID } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: 'Invalid gallery ID' });
        }

        // Find existing entry to handle image cleanup
        const existingGallery = await Gallery.findById(id);
        if (!existingGallery) {
            return res.status(404).json({ success: false, message: 'Gallery entry not found' });
        }

        // If public_id is changed, delete the old image from Cloudinary
        if (public_id && public_id !== existingGallery.public_id) {
            try {
                await cloudinary.uploader.destroy(existingGallery.public_id);
            } catch (cloudinaryError) {
                console.error(`Failed to delete old image ${existingGallery.public_id} from Cloudinary:`, cloudinaryError);
            }
        }

        const updates = {};
        if (url) updates.url = url;
        if (module) updates.module = module;
        if (public_id) updates.public_id = public_id;
        if (servID) updates.servID = servID;
        if (subServID !== undefined) updates.subServID = subServID;

        const gallery = await Gallery.findByIdAndUpdate(id, updates, { new: true, runValidators: true });

        res.status(200).json({
            success: true,
            message: 'Gallery updated successfully',
            data: gallery
        });
    } catch (error) {
        console.error('Update gallery error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Delete Gallery entry by _id (also deletes image from Cloudinary)
exports.deleteFromGallery = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: 'Invalid gallery ID' });
        }

        // First find the gallery to get public_id
        const gallery = await Gallery.findById(id);

        if (!gallery) {
            return res.status(404).json({ success: false, message: 'Gallery entry not found' });
        }

        // Delete image from Cloudinary
        try {
            await cloudinary.uploader.destroy(gallery.public_id);
        } catch (cloudinaryError) {
            console.error(`Failed to delete image ${gallery.public_id} from Cloudinary:`, cloudinaryError);
        }

        // Delete from MongoDB
        await Gallery.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: 'Gallery image deleted successfully'
        });
    } catch (error) {
        console.error('Delete gallery error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Delete multiple Gallery entries by _ids (also deletes images from Cloudinary)
exports.deleteMultipleFromGallery = async (req, res) => {
    try {
        const { ids } = req.body;

        if (!ids || !Array.isArray(ids) || ids.length === 0) {
            return res.status(400).json({ success: false, message: 'Required: ids (array of gallery _ids)' });
        }

        // Validate all IDs
        for (const id of ids) {
            if (!mongoose.Types.ObjectId.isValid(id)) {
                return res.status(400).json({ success: false, message: `Invalid gallery ID: ${id}` });
            }
        }

        // Find all gallery entries to get public_ids
        const galleries = await Gallery.find({ _id: { $in: ids } });

        if (galleries.length === 0) {
            return res.status(404).json({ success: false, message: 'No gallery entries found' });
        }

        // Delete all images from Cloudinary
        const deletePromises = galleries.map(gallery => {
            return cloudinary.uploader.destroy(gallery.public_id).catch(err => {
                console.error(`Failed to delete image ${gallery.public_id} from Cloudinary:`, err);
                return null;
            });
        });

        await Promise.all(deletePromises);

        // Delete from MongoDB
        await Gallery.deleteMany({ _id: { $in: ids } });

        res.status(200).json({
            success: true,
            message: `${galleries.length} gallery image(s) deleted successfully`
        });
    } catch (error) {
        console.error('Delete multiple gallery error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};
