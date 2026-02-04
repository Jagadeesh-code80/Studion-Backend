const mongoose = require('mongoose');

const bannerSchema = new mongoose.Schema({
  webBanner: {
    type: String,
    required: true
  },
  webBannerPublicId: {
    type: String,
    required: true
  },
  mobileBanner: {
    type: String,
    required: true
  },
  mobileBannerPublicId: {
    type: String,
    required: true
  },
  btnText: {
    type: String,
    maxlength: 15,
  },
  btnTextClr: {
    type: String,
    validate: {
      validator: function (v) {
        return /^#([0-9A-F]{3}){1,2}$/i.test(v) || /^[a-zA-Z]+$/.test(v);
      },
      message: props => `${props.value} is not a valid color`
    }
  },
  redirectionLink: {
    type: String,
  },
  btnColor: {
    type: String,
    validate: {
      validator: function (v) {
        return /^#([0-9A-F]{3}){1,2}$/i.test(v) || /^[a-zA-Z]+$/.test(v);
      },
      message: props => `${props.value} is not a valid color`
    }
  },
  btnPosition: {
    type: String,
    enum: [
      'top-left', '', 'top-center', 'top-right',
      'middle-left', 'middle-center', 'middle-right',
      'bottom-left', 'bottom-center', 'bottom-right'
    ],
    default: 'middle-center'
  },

  fromDate: {
    type: Date,
    required: true
  },
  toDate: {
    type: Date,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Banner', bannerSchema);
