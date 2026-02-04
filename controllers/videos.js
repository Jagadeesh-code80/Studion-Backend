const Video = require('../models/videos');
const mongoose = require('mongoose');

// Add Video
exports.addVideo = async (req, res) => {
    try {
        const { videoID, url, title, servID, isActive } = req.body;

        if (!videoID || !title || !servID) {
            return res.status(400).json({ success: false, message: 'Required fields: videoID, title, servID' });
        }

        if (!mongoose.Types.ObjectId.isValid(servID)) {
            return res.status(400).json({ success: false, message: 'Invalid service ID' });
        }

        const video = new Video({
            videoID,
            url,
            title,
            servID,
            isActive
        });

        await video.save();

        res.status(201).json({
            success: true,
            message: 'Video added successfully',
            data: video
        });
    } catch (error) {
        console.error('Add video error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Get all Videos
exports.getAllVideos = async (req, res) => {
    try {
        const videos = await Video.find().populate('servID', 'name').sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            total: videos.length,
            data: videos
        });
    } catch (error) {
        console.error('Get videos error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Get Videos by Service ID
exports.getVideosByService = async (req, res) => {
    try {
        const { serviceID } = req.params;

        if (!mongoose.Types.ObjectId.isValid(serviceID)) {
            return res.status(400).json({ success: false, message: 'Invalid service ID' });
        }

        const videos = await Video.find({ servID: serviceID }).sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            total: videos.length,
            data: videos
        });
    } catch (error) {
        console.error('Get videos by service error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Get Video by ID
exports.getVideoById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: 'Invalid video ID' });
        }

        const video = await Video.findById(id).populate('servID', 'name');
        if (!video) {
            return res.status(404).json({ success: false, message: 'Video not found' });
        }

        res.status(200).json({
            success: true,
            data: video
        });
    } catch (error) {
        console.error('Get video error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Update Video
exports.updateVideo = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: 'Invalid video ID' });
        }

        if (updates.servID && !mongoose.Types.ObjectId.isValid(updates.servID)) {
            return res.status(400).json({ success: false, message: 'Invalid service ID' });
        }

        const video = await Video.findByIdAndUpdate(id, updates, { new: true, runValidators: true });

        if (!video) {
            return res.status(404).json({ success: false, message: 'Video not found' });
        }

        res.status(200).json({
            success: true,
            message: 'Video updated successfully',
            data: video
        });
    } catch (error) {
        console.error('Update video error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Delete Video
exports.deleteVideo = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: 'Invalid video ID' });
        }

        const video = await Video.findByIdAndDelete(id);

        if (!video) {
            return res.status(404).json({ success: false, message: 'Video not found' });
        }

        res.status(200).json({
            success: true,
            message: 'Video deleted successfully'
        });
    } catch (error) {
        console.error('Delete video error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};
