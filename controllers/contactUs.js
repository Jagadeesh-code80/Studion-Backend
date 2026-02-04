const ContactUs = require('../models/contactUs');
const mongoose = require('mongoose');

// Create a new contact request
exports.createContactRequest = async (req, res) => {
    try {
        const { name, email, mobile, serviceInterestedIn, message } = req.body;

        if (!name || !email || !mobile || !serviceInterestedIn || !message) {
            return res.status(400).json({
                success: false,
                message: 'Required fields: name, email, mobile, serviceInterestedIn, message'
            });
        }

        const contactRequest = new ContactUs({
            name,
            email,
            mobile,
            serviceInterestedIn,
            message
        });

        await contactRequest.save();

        res.status(201).json({
            success: true,
            message: 'Contact request submitted successfully',
            data: contactRequest
        });
    } catch (error) {
        console.error('Create contact request error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal Server Error',
            error: error.message
        });
    }
};

// Get all contact requests
exports.getAllContactRequests = async (req, res) => {
    try {
        const contactRequests = await ContactUs.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            data: contactRequests
        });
    } catch (error) {
        console.error('Get contact requests error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal Server Error',
            error: error.message
        });
    }
};

// Get contact request by ID
exports.getContactRequestById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid contact request ID'
            });
        }

        const contactRequest = await ContactUs.findById(id);
        if (!contactRequest) {
            return res.status(404).json({
                success: false,
                message: 'Contact request not found'
            });
        }

        res.status(200).json({
            success: true,
            data: contactRequest
        });
    } catch (error) {
        console.error('Get contact request error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal Server Error',
            error: error.message
        });
    }
};

// Delete contact request
exports.deleteContactRequest = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid contact request ID'
            });
        }

        const contactRequest = await ContactUs.findByIdAndDelete(id);

        if (!contactRequest) {
            return res.status(404).json({
                success: false,
                message: 'Contact request not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Contact request deleted successfully'
        });
    } catch (error) {
        console.error('Delete contact request error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal Server Error',
            error: error.message
        });
    }
};
