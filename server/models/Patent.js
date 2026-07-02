const mongoose = require('mongoose');

const patentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a patent title']
  },
  patentNumber: {
    type: String,
    required: false
  },
  inventors: {
    type: [String],
    required: [true, 'Please add inventors']
  },
  filingDate: {
    type: Date,
    required: false
  },
  status: {
    type: String,
    enum: ['Filed', 'Published', 'Granted', 'Rejected'],
    default: 'Filed'
  },
  documentUrl: {
    type: String, // Cloudinary URL
    required: false
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Patent', patentSchema);
