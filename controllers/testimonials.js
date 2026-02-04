const Testimonial = require('../models/testimonials');
const mongoose = require('mongoose');
const cloudinary = require('cloudinary').v2;
require('dotenv').config();

// Cloudinary Configuration
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// Add Testimonial
exports.addTestimonial = async (req, res) => {
    try {
        const { name, role, content, rating, image, publicImageID, servID, isActive } = req.body;

        if (!name || !content) {
            return res.status(400).json({ success: false, message: 'Name and content are required' });
        }

        const testimonial = new Testimonial({
            name,
            role,
            content,
            rating,
            image,
            publicImageID,
            servID,
            isActive
        });

        await testimonial.save();

        res.status(201).json({
            success: true,
            message: 'Testimonial added successfully',
            data: testimonial
        });
    } catch (error) {
        console.error('Add testimonial error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Get all Testimonials
exports.getAllTestimonials = async (req, res) => {
    try {
        const testimonials = await Testimonial.find().populate('servID', 'name').sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            total: testimonials.length,
            data: testimonials
        });
    } catch (error) {
        console.error('Get testimonials error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Get Testimonial by ID
exports.getTestimonialById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: 'Invalid testimonial ID' });
        }

        const testimonial = await Testimonial.findById(id).populate('servID', 'name');
        if (!testimonial) {
            return res.status(404).json({ success: false, message: 'Testimonial not found' });
        }

        res.status(200).json({
            success: true,
            data: testimonial
        });
    } catch (error) {
        console.error('Get testimonial error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Update Testimonial
exports.updateTestimonial = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: 'Invalid testimonial ID' });
        }

        // Find existing testimonial for cleanup
        const existingTestimonial = await Testimonial.findById(id);
        if (!existingTestimonial) {
            return res.status(404).json({ success: false, message: 'Testimonial not found' });
        }

        // If publicImageID is changed, delete the old image from Cloudinary
        if (updates.publicImageID && updates.publicImageID !== existingTestimonial.publicImageID) {
            try {
                if (existingTestimonial.publicImageID) {
                    await cloudinary.uploader.destroy(existingTestimonial.publicImageID);
                }
            } catch (err) {
                console.error(`Failed to delete old image ${existingTestimonial.publicImageID} from Cloudinary:`, err);
            }
        }

        const testimonial = await Testimonial.findByIdAndUpdate(id, updates, { new: true, runValidators: true });

        res.status(200).json({
            success: true,
            message: 'Testimonial updated successfully',
            data: testimonial
        });
    } catch (error) {
        console.error('Update testimonial error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Delete Testimonial
exports.deleteTestimonial = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: 'Invalid testimonial ID' });
        }

        const testimonial = await Testimonial.findById(id);

        if (!testimonial) {
            return res.status(404).json({ success: false, message: 'Testimonial not found' });
        }

        // Delete image from Cloudinary
        try {
            if (testimonial.publicImageID) {
                await cloudinary.uploader.destroy(testimonial.publicImageID);
            }
        } catch (err) {
            console.error(`Failed to delete testimonial image from Cloudinary:`, err);
        }

        // Delete from MongoDB
        await Testimonial.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: 'Testimonial deleted successfully'
        });
    } catch (error) {
        console.error('Delete testimonial error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};
