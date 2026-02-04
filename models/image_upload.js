const mongoose = require('mongoose');

const imageUploadSchema = new mongoose.Schema({
    images: [{
        url: {
            type: String,
            required: true
        },
        public_id: {
            type: String,
            required: true
        }
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('ImageUpload', imageUploadSchema);