const mongoose = require('mongoose');

const subServiceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        trim: true
    }
});

const serviceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    subText: {
        type: String,
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    subServices: [subServiceSchema],
    cardImage: {
        type: String,
        required: true
    },
    cardImagePublicID: {
        type: String,
        required: true
    },
    breadcrumbImage: {
        type: String,
        required: true
    },
    breadcrumbImagePublicID: {
        type: String,
        required: true
    },
    youtubeLinks: [{
        type: String,
        trim: true
    }],
    isActive: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);
