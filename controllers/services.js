const Service = require('../models/services');
const mongoose = require('mongoose');
const cloudinary = require('cloudinary').v2;
require('dotenv').config();

// Cloudinary Configuration
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// Create Service
exports.createService = async (req, res) => {
    try {
        const { name, subText, description, subServices, cardImage, cardImagePublicID, breadcrumbImage, breadcrumbImagePublicID, youtubeLinks, isActive } = req.body;

        if (!name || !cardImage || !cardImagePublicID || !breadcrumbImage || !breadcrumbImagePublicID) {
            return res.status(400).json({ success: false, message: 'Required fields: name, cardImage, cardImagePublicID, breadcrumbImage, breadcrumbImagePublicID' });
        }

        const service = new Service({
            name,
            subText,
            description,
            subServices,
            cardImage,
            cardImagePublicID,
            breadcrumbImage,
            breadcrumbImagePublicID,
            youtubeLinks,
            isActive
        });

        await service.save();

        res.status(201).json({
            success: true,
            message: 'Service created successfully',
            data: service
        });
    } catch (error) {
        console.error('Create service error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Get all Services
exports.getAllServices = async (req, res) => {
    try {
        const services = await Service.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            data: services
        });
    } catch (error) {
        console.error('Get services error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Get Service by ID
exports.getServiceById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: 'Invalid service ID' });
        }

        const service = await Service.findById(id);
        if (!service) {
            return res.status(404).json({ success: false, message: 'Service not found' });
        }

        res.status(200).json({
            success: true,
            data: service
        });
    } catch (error) {
        console.error('Get service error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Update Service
exports.updateService = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: 'Invalid service ID' });
        }

        // Find existing service for cleanup
        const existingService = await Service.findById(id);
        if (!existingService) {
            return res.status(404).json({ success: false, message: 'Service not found' });
        }

        // If cardImagePublicID is changed, delete the old image from Cloudinary
        if (updates.cardImagePublicID && updates.cardImagePublicID !== existingService.cardImagePublicID) {
            try {
                await cloudinary.uploader.destroy(existingService.cardImagePublicID);
            } catch (err) {
                console.error(`Failed to delete old cardImage ${existingService.cardImagePublicID} from Cloudinary:`, err);
            }
        }

        // If breadcrumbImagePublicID is changed, delete the old image from Cloudinary
        if (updates.breadcrumbImagePublicID && updates.breadcrumbImagePublicID !== existingService.breadcrumbImagePublicID) {
            try {
                await cloudinary.uploader.destroy(existingService.breadcrumbImagePublicID);
            } catch (err) {
                console.error(`Failed to delete old breadcrumbImage ${existingService.breadcrumbImagePublicID} from Cloudinary:`, err);
            }
        }

        const service = await Service.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
        平衡
        if (!service) {
            return res.status(404).json({ success: false, message: 'Service not found' });
        }

        res.status(200).json({
            success: true,
            message: 'Service updated successfully',
            data: service
        });
    } catch (error) {
        console.error('Update service error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Delete Service
exports.deleteService = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: 'Invalid service ID' });
        }

        const service = await Service.findById(id);

        if (!service) {
            return res.status(404).json({ success: false, message: 'Service not found' });
        }

        // Delete images from Cloudinary
        try {
            await cloudinary.uploader.destroy(service.cardImagePublicID);
            await cloudinary.uploader.destroy(service.breadcrumbImagePublicID);
        } catch (err) {
            console.error(`Failed to delete service images from Cloudinary:`, err);
        }

        // Delete from MongoDB
        await Service.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: 'Service deleted successfully'
        });
    } catch (error) {
        console.error('Delete service error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};
