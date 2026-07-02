const mongoose = require('mongoose');

const publicationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a publication title']
  },
  authors: {
    type: [String],
    required: [true, 'Please add authors']
  },
  abstract: {
    type: String,
    required: false
  },
  keywords: {
    type: [String],
    required: false
  },
  publicationYear: {
    type: Number,
    required: true
  },
  publisher: {
    type: String,
    required: false
  },
  doi: {
    type: String,
    required: false
  },
  indexing: {
    type: String,
    required: false
  },
  citationCount: {
    type: Number,
    default: 0
  },
  type: {
    type: String,
    enum: ['Journal', 'Conference', 'Book', 'Patent', 'Book Chapter'],
    required: true
  },
  status: {
    type: String,
    enum: ['Published', 'Accepted', 'Under Review'],
    default: 'Published'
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

module.exports = mongoose.model('Publication', publicationSchema);
