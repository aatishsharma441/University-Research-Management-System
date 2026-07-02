const User = require('../models/User');
const Publication = require('../models/Publication');
const Project = require('../models/Project');
const Grant = require('../models/Grant');
const Patent = require('../models/Patent');

// @desc    Global Search
// @route   GET /api/search?q=query
// @access  Public
exports.globalSearch = async (req, res) => {
  try {
    const query = req.query.q;
    
    if (!query) {
      return res.status(400).json({ success: false, message: 'Please provide a search query' });
    }

    const regex = new RegExp(query, 'i');

    const [faculty, publications, projects, grants, patents] = await Promise.all([
      User.find({ role: 'Faculty', name: regex }).select('name email role'),
      Publication.find({ title: regex }),
      Project.find({ title: regex }),
      Grant.find({ grantName: regex }),
      Patent.find({ title: regex })
    ]);

    res.status(200).json({
      success: true,
      data: {
        faculty,
        publications,
        projects,
        grants,
        patents
      }
    });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
