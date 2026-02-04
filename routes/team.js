const express = require('express');
const router = express.Router();
const teamController = require('../controllers/team');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// @route   POST /api/team
// @desc    Create a new team member
// @access  Private (SA)
/* Payload:
{
  "name": "James Anderson",
  "role": "Founder & Lead Photographer",
  "image": "url",
  "publicImageID": "cloudinary_id",
  "description": "15+ years of experience",
  "bio": "James founded AS Wedding Stories...",
  "isActive": true
}
*/
router.post('/', verifyToken, authorizeRoles('SA'), teamController.createTeamMember);

// @route   GET /api/team
// @desc    Get all team members
// @access  Public
router.get('/', teamController.getAllTeamMembers);

// @route   GET /api/team/:id
// @desc    Get team member by ID
// @access  Public
router.get('/:id', teamController.getTeamMemberById);

// @route   PUT /api/team/:id
// @desc    Update a team member
// @access  Private (SA)
router.put('/:id', verifyToken, authorizeRoles('SA'), teamController.updateTeamMember);

// @route   DELETE /api/team/:id
// @desc    Delete a team member
// @access  Private (SA)
router.delete('/:id', verifyToken, authorizeRoles('SA'), teamController.deleteTeamMember);

module.exports = router;
