const Publication = require('../models/Publication');

// @desc    Get all publications
// @route   GET /api/publications
// @access  Public
exports.getPublications = async (req, res) => {
  try {
    const publications = await Publication.find().populate('user', ['name', 'department']);
    res.status(200).json({ success: true, count: publications.length, data: publications });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Get single publication
// @route   GET /api/publications/:id
// @access  Public
exports.getPublication = async (req, res) => {
  try {
    const publication = await Publication.findById(req.params.id).populate('user', ['name']);
    
    if (!publication) {
      return res.status(404).json({ success: false, message: 'Publication not found' });
    }

    res.status(200).json({ success: true, data: publication });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Create new publication
// @route   POST /api/publications
// @access  Private
exports.createPublication = async (req, res) => {
  try {
    // Add user to req.body
    req.body.user = req.user.id;

    // Handle file upload if present
    if (req.file) {
      req.body.documentUrl = req.file.path; // Cloudinary URL
    }

    // Convert comma separated lists to arrays
    if (req.body.authors && typeof req.body.authors === 'string') {
      req.body.authors = req.body.authors.split(',').map(a => a.trim());
    }
    if (req.body.keywords && typeof req.body.keywords === 'string') {
      req.body.keywords = req.body.keywords.split(',').map(k => k.trim());
    }

    const publication = await Publication.create(req.body);

    res.status(201).json({ success: true, data: publication });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update publication
// @route   PUT /api/publications/:id
// @access  Private
exports.updatePublication = async (req, res) => {
  try {
    let publication = await Publication.findById(req.params.id);

    if (!publication) {
      return res.status(404).json({ success: false, message: 'Publication not found' });
    }

    // Make sure user owns publication
    if (publication.user.toString() !== req.user.id && req.user.role !== 'Super Admin') {
      return res.status(401).json({ success: false, message: 'Not authorized to update this publication' });
    }

    if (req.file) {
      req.body.documentUrl = req.file.path;
    }

    if (req.body.authors && typeof req.body.authors === 'string') {
      req.body.authors = req.body.authors.split(',').map(a => a.trim());
    }
    if (req.body.keywords && typeof req.body.keywords === 'string') {
      req.body.keywords = req.body.keywords.split(',').map(k => k.trim());
    }

    publication = await Publication.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({ success: true, data: publication });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete publication
// @route   DELETE /api/publications/:id
// @access  Private
exports.deletePublication = async (req, res) => {
  try {
    const publication = await Publication.findById(req.params.id);

    if (!publication) {
      return res.status(404).json({ success: false, message: 'Publication not found' });
    }

    // Make sure user owns publication
    if (publication.user.toString() !== req.user.id && req.user.role !== 'Super Admin') {
      return res.status(401).json({ success: false, message: 'Not authorized to delete this publication' });
    }

    await publication.deleteOne();

    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
