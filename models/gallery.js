const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({

    url: {
        type: String,
        required: true
    },
    module: {
        type: String,
        required: true
    },
    public_id: {
        type: String,
        required: true
    },
    servID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service'
    },
    subServID: {
        type: String, // String identifier for nested sub-service
        trim: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Gallery', gallerySchema);
