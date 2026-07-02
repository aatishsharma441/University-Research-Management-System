const Patent = require('../models/Patent');

exports.getPatents = async (req, res) => {
  try {
    const patents = await Patent.find().populate('user', ['name']);
    res.status(200).json({ success: true, data: patents });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

exports.getPatent = async (req, res) => {
  try {
    const patent = await Patent.findById(req.params.id).populate('user', ['name']);
    if (!patent) return res.status(404).json({ success: false, message: 'Patent not found' });
    res.status(200).json({ success: true, data: patent });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

exports.createPatent = async (req, res) => {
  try {
    req.body.user = req.user.id;
    if (req.file) req.body.documentUrl = req.file.path;
    
    if (req.body.inventors && typeof req.body.inventors === 'string') {
        req.body.inventors = req.body.inventors.split(',').map(i => i.trim());
    }

    const patent = await Patent.create(req.body);
    res.status(201).json({ success: true, data: patent });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updatePatent = async (req, res) => {
  try {
    let patent = await Patent.findById(req.params.id);
    if (!patent) return res.status(404).json({ success: false, message: 'Patent not found' });
    
    if (patent.user.toString() !== req.user.id && req.user.role !== 'Super Admin') {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    if (req.file) req.body.documentUrl = req.file.path;
    
    if (req.body.inventors && typeof req.body.inventors === 'string') {
        req.body.inventors = req.body.inventors.split(',').map(i => i.trim());
    }

    patent = await Patent.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ success: true, data: patent });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deletePatent = async (req, res) => {
  try {
    const patent = await Patent.findById(req.params.id);
    if (!patent) return res.status(404).json({ success: false, message: 'Patent not found' });
    
    if (patent.user.toString() !== req.user.id && req.user.role !== 'Super Admin') {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    await patent.deleteOne();
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
