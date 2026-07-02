const Profile = require('../models/Profile');
const User = require('../models/User');

// @desc    Get current user profile
// @route   GET /api/profile/me
// @access  Private
exports.getMyProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user.id }).populate('user', ['name', 'email', 'role']);

    if (!profile) {
      return res.status(404).json({ success: false, message: 'There is no profile for this user' });
    }

    res.status(200).json({ success: true, profile });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Create or update user profile
// @route   POST /api/profile
// @access  Private
exports.createOrUpdateProfile = async (req, res) => {
  const {
    designation,
    department,
    researchInterests,
    orcid,
    googleScholarLink,
    researchGateLink,
    profilePhoto,
    biography
  } = req.body;

  // Build profile object
  const profileFields = {};
  profileFields.user = req.user.id;
  if (designation) profileFields.designation = designation;
  if (department) profileFields.department = department;
  if (orcid) profileFields.orcid = orcid;
  if (googleScholarLink) profileFields.googleScholarLink = googleScholarLink;
  if (researchGateLink) profileFields.researchGateLink = researchGateLink;
  
  if (req.file) {
    profileFields.profilePhoto = req.file.path;
  } else if (profilePhoto) {
    profileFields.profilePhoto = profilePhoto;
  }
  
  if (biography) profileFields.biography = biography;
  if (researchInterests) {
    profileFields.researchInterests = Array.isArray(researchInterests)
      ? researchInterests
      : researchInterests.split(',').map((skill) => skill.trim());
  }

  try {
    let profile = await Profile.findOne({ user: req.user.id });

    if (profile) {
      // Update
      profile = await Profile.findOneAndUpdate(
        { user: req.user.id },
        { $set: profileFields },
        { new: true }
      );
      return res.status(200).json({ success: true, profile });
    }

    // Create
    profile = new Profile(profileFields);
    await profile.save();
    res.status(201).json({ success: true, profile });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get all profiles
// @route   GET /api/profile
// @access  Public
exports.getProfiles = async (req, res) => {
  try {
    const profiles = await Profile.find().populate('user', ['name', 'email', 'role']);
    res.status(200).json({ success: true, profiles });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get profile by user ID
// @route   GET /api/profile/user/:user_id
// @access  Public
exports.getProfileByUserId = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.params.user_id }).populate('user', ['name', 'email', 'role']);

    if (!profile) return res.status(404).json({ success: false, message: 'Profile not found' });

    res.status(200).json({ success: true, profile });
  } catch (err) {
    console.error(err.message);
    if (err.kind == 'ObjectId') {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }
    res.status(500).send('Server Error');
  }
};
