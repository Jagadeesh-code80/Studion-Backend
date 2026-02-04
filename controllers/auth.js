const User = require('../models/user');
const jwt = require('jsonwebtoken');

const secretKey = process.env.JWT_SECRET || 'your_secret_key';

// Register User
exports.register = async (req, res) => {
    try {
        const { firstName, lastName, email, phoneNumber, password, roleName } = req.body;


        if (!firstName) {
            return res.status(400).json({
                success: false,
                message: 'firstName is required'
            });
        }

        if (!lastName) {
            return res.status(400).json({
                success: false,
                message: 'lastName is required'
            });
        }

        if (!email) {
            return res.status(400).json({
                success: false,
                message: 'email is required'
            });
        }

        if (!phoneNumber) {
            return res.status(400).json({
                success: false,
                message: 'phoneNumber is required'
            });
        }

        if (!password) {
            return res.status(400).json({
                success: false,
                message: 'password is required'
            });
        }

        if (!roleName) {
            return res.status(400).json({
                success: false,
                message: 'roleName is required'
            });
        }


        // Check if user already exists by email or phone
        let user = await User.findOne({
            $or: [{ email }, { phoneNumber }]
        });

        if (user) {
            return res.status(400).json({ message: 'User with this email or phone already exists' });
        }

        user = new User({
            firstName,
            lastName,
            email,
            phoneNumber,
            password,
            roleName
        });

        await user.save();

        const token = jwt.sign({ id: user._id, role: user.roleName }, secretKey, {
            expiresIn: '24h'
        });

        res.status(201).json({
            message: 'User registered successfully',
            token,
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                phoneNumber: user.phoneNumber,
                roleName: user.roleName
            }
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Login User
exports.login = async (req, res) => {
    try {
        const { identifier, password } = req.body; // identifier can be email or phone

        const user = await User.findOne({
            $or: [{ email: identifier }, { phoneNumber: identifier }]
        });

        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: user._id, role: user.roleName }, secretKey, {
            expiresIn: '24h'
        });

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                phoneNumber: user.phoneNumber,
                roleName: user.roleName
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get Current User Profile
exports.getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json({
            success: true,
            data: user
        });
    } catch (error) {
        console.error('Get profile error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

// Get All Users (SA only)
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password').sort({ createdAt: -1 });
        res.json({
            success: true,
            data: users
        });
    } catch (error) {
        console.error('Get all users error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
