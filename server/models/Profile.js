const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  designation: {
    type: String,
    required: false
  },
  department: {
    type: String,
    required: false
  },
  researchInterests: {
    type: [String],
    required: false
  },
  orcid: {
    type: String,
    required: false
  },
  googleScholarLink: {
    type: String,
    required: false
  },
  researchGateLink: {
    type: String,
    required: false
  },
  profilePhoto: {
    type: String,
    required: false,
    default: 'https://via.placeholder.com/150'
  },
  biography: {
    type: String,
    required: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Profile', profileSchema);
