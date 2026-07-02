const Grant = require('../models/Grant');

exports.getGrants = async (req, res) => {
  try {
    const grants = await Grant.find().populate('user', ['name']);
    res.status(200).json({ success: true, data: grants });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

exports.getGrant = async (req, res) => {
  try {
    const grant = await Grant.findById(req.params.id).populate('user', ['name']);
    if (!grant) return res.status(404).json({ success: false, message: 'Grant not found' });
    res.status(200).json({ success: true, data: grant });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

exports.createGrant = async (req, res) => {
  try {
    req.body.user = req.user.id;
    if (req.file) req.body.proposalDocumentUrl = req.file.path;
    
    const grant = await Grant.create(req.body);
    res.status(201).json({ success: true, data: grant });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateGrant = async (req, res) => {
  try {
    let grant = await Grant.findById(req.params.id);
    if (!grant) return res.status(404).json({ success: false, message: 'Grant not found' });
    
    if (grant.user.toString() !== req.user.id && req.user.role !== 'Super Admin') {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    if (req.file) req.body.proposalDocumentUrl = req.file.path;

    grant = await Grant.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ success: true, data: grant });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteGrant = async (req, res) => {
  try {
    const grant = await Grant.findById(req.params.id);
    if (!grant) return res.status(404).json({ success: false, message: 'Grant not found' });
    
    if (grant.user.toString() !== req.user.id && req.user.role !== 'Super Admin') {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    await grant.deleteOne();
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
