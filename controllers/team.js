const Team = require('../models/team');
const mongoose = require('mongoose');
const cloudinary = require('cloudinary').v2;
require('dotenv').config();

// Cloudinary Configuration
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// Create Team Member
exports.createTeamMember = async (req, res) => {
    try {
        const { name, role, image, publicImageID, description, bio, isActive } = req.body;

        if (!name || !role || !image || !publicImageID) {
            return res.status(400).json({ success: false, message: 'Required fields: name, role, image, publicImageID' });
        }

        const teamMember = new Team({
            name,
            role,
            image,
            publicImageID,
            description,
            bio,
            isActive
        });

        await teamMember.save();

        res.status(201).json({
            success: true,
            message: 'Team member created successfully',
            data: teamMember
        });
    } catch (error) {
        console.error('Create team member error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Get all Team Members
exports.getAllTeamMembers = async (req, res) => {
    try {
        const teamMembers = await Team.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            data: teamMembers
        });
    } catch (error) {
        console.error('Get team members error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Get Team Member by ID
exports.getTeamMemberById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: 'Invalid team member ID' });
        }

        const teamMember = await Team.findById(id);
        if (!teamMember) {
            return res.status(404).json({ success: false, message: 'Team member not found' });
        }

        res.status(200).json({
            success: true,
            data: teamMember
        });
    } catch (error) {
        console.error('Get team member error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Update Team Member
exports.updateTeamMember = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: 'Invalid team member ID' });
        }

        // Find existing team member for cleanup
        const existingMember = await Team.findById(id);
        if (!existingMember) {
            return res.status(404).json({ success: false, message: 'Team member not found' });
        }

        // If publicImageID is changed, delete the old image from Cloudinary
        if (updates.publicImageID && updates.publicImageID !== existingMember.publicImageID) {
            try {
                await cloudinary.uploader.destroy(existingMember.publicImageID);
            } catch (err) {
                console.error(`Failed to delete old image ${existingMember.publicImageID} from Cloudinary:`, err);
            }
        }

        const teamMember = await Team.findByIdAndUpdate(id, updates, { new: true, runValidators: true });

        res.status(200).json({
            success: true,
            message: 'Team member updated successfully',
            data: teamMember
        });
    } catch (error) {
        console.error('Update team member error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Delete Team Member
exports.deleteTeamMember = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: 'Invalid team member ID' });
        }

        const teamMember = await Team.findById(id);

        if (!teamMember) {
            return res.status(404).json({ success: false, message: 'Team member not found' });
        }

        // Delete image from Cloudinary
        try {
            await cloudinary.uploader.destroy(teamMember.publicImageID);
        } catch (err) {
            console.error(`Failed to delete team member image from Cloudinary:`, err);
        }

        // Delete from MongoDB
        await Team.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: 'Team member deleted successfully'
        });
    } catch (error) {
        console.error('Delete team member error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};
