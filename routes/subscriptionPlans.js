const express = require('express');
const router = express.Router();
const subscriptionPlanController = require('../controllers/subscriptionPlans');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// @route   POST /api/subscription-plans
// @desc    Create a new subscription plan
// @access  Private (SA)
/* Payload:
{
  "name": "Classic",
  "price": "₹12,999",
  "description": "Our most popular newborn package",
  "popular": true,
  "features": ["2 Hour Session", "3 Setups/Backdrops"],
  "servID": "service_id_here",
  "isActive": true
}
*/
router.post('/', verifyToken, authorizeRoles('SA'), subscriptionPlanController.createSubscriptionPlan);

// @route   GET /api/subscription-plans
// @desc    Get all subscription plans
// @access  Public
router.get('/', subscriptionPlanController.getAllSubscriptionPlans);

// @route   GET /api/subscription-plans/service/:serviceID
// @desc    Get subscription plans by service ID
// @access  Public
router.get('/service/:serviceID', subscriptionPlanController.getSubscriptionPlansByService);

// @route   GET /api/subscription-plans/:id
// @desc    Get subscription plan by ID
// @access  Public
router.get('/:id', subscriptionPlanController.getSubscriptionPlanById);

// @route   PUT /api/subscription-plans/:id
// @desc    Update a subscription plan
// @access  Private (SA)
router.put('/:id', verifyToken, authorizeRoles('SA'), subscriptionPlanController.updateSubscriptionPlan);

// @route   DELETE /api/subscription-plans/:id
// @desc    Delete a subscription plan
// @access  Private (SA)
router.delete('/:id', verifyToken, authorizeRoles('SA'), subscriptionPlanController.deleteSubscriptionPlan);

module.exports = router;
