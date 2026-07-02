const mongoose = require('mongoose');

const grantSchema = new mongoose.Schema({
  grantName: {
    type: String,
    required: [true, 'Please add a grant name']
  },
  fundingAgency: {
    type: String,
    required: [true, 'Please add a funding agency']
  },
  amount: {
    type: Number,
    required: [true, 'Please add grant amount']
  },
  proposalDocumentUrl: {
    type: String, // Cloudinary URL
    required: false
  },
  status: {
    type: String,
    enum: ['Submitted', 'Under Review', 'Approved', 'Rejected'],
    default: 'Submitted'
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Grant', grantSchema);
