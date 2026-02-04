const SubscriptionPlan = require('../models/subscriptionPlans');
const mongoose = require('mongoose');

// Create Subscription Plan
exports.createSubscriptionPlan = async (req, res) => {
    try {
        const { name, price, description, popular, features, servID, isActive } = req.body;

        if (!name || !price || !servID) {
            return res.status(400).json({ success: false, message: 'Required fields: name, price, servID' });
        }

        if (!mongoose.Types.ObjectId.isValid(servID)) {
            return res.status(400).json({ success: false, message: 'Invalid service ID' });
        }

        const plan = new SubscriptionPlan({
            name,
            price,
            description,
            popular,
            features,
            servID,
            isActive
        });

        await plan.save();

        res.status(201).json({
            success: true,
            message: 'Subscription plan created successfully',
            data: plan
        });
    } catch (error) {
        console.error('Create subscription plan error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Get all Subscription Plans
exports.getAllSubscriptionPlans = async (req, res) => {
    try {
        const plans = await SubscriptionPlan.find().populate('servID', 'name').sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            total: plans.length,
            data: plans
        });
    } catch (error) {
        console.error('Get subscription plans error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Get Subscription Plans by Service ID
exports.getSubscriptionPlansByService = async (req, res) => {
    try {
        const { serviceID } = req.params;

        if (!mongoose.Types.ObjectId.isValid(serviceID)) {
            return res.status(400).json({ success: false, message: 'Invalid service ID' });
        }

        const plans = await SubscriptionPlan.find({ servID: serviceID }).sort({ popular: -1, createdAt: 1 });
        res.status(200).json({
            success: true,
            total: plans.length,
            data: plans
        });
    } catch (error) {
        console.error('Get subscription plans by service error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Get Subscription Plan by ID
exports.getSubscriptionPlanById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: 'Invalid plan ID' });
        }

        const plan = await SubscriptionPlan.findById(id).populate('servID', 'name');
        if (!plan) {
            return res.status(404).json({ success: false, message: 'Subscription plan not found' });
        }

        res.status(200).json({
            success: true,
            data: plan
        });
    } catch (error) {
        console.error('Get subscription plan error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Update Subscription Plan
exports.updateSubscriptionPlan = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: 'Invalid plan ID' });
        }

        if (updates.servID && !mongoose.Types.ObjectId.isValid(updates.servID)) {
            return res.status(400).json({ success: false, message: 'Invalid service ID' });
        }

        const plan = await SubscriptionPlan.findByIdAndUpdate(id, updates, { new: true, runValidators: true });

        if (!plan) {
            return res.status(404).json({ success: false, message: 'Subscription plan not found' });
        }

        res.status(200).json({
            success: true,
            message: 'Subscription plan updated successfully',
            data: plan
        });
    } catch (error) {
        console.error('Update subscription plan error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};

// Delete Subscription Plan
exports.deleteSubscriptionPlan = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: 'Invalid plan ID' });
        }

        const plan = await SubscriptionPlan.findByIdAndDelete(id);

        if (!plan) {
            return res.status(404).json({ success: false, message: 'Subscription plan not found' });
        }

        res.status(200).json({
            success: true,
            message: 'Subscription plan deleted successfully'
        });
    } catch (error) {
        console.error('Delete subscription plan error:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error', error: error.message });
    }
};
