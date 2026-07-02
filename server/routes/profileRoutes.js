const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getMyProfile,
  createOrUpdateProfile,
  getProfiles,
  getProfileByUserId
} = require('../controllers/profileController');

const { upload } = require('../config/cloudinary');

router.route('/')
  .get(getProfiles)
  .post(protect, upload.single('profilePhoto'), createOrUpdateProfile);

router.get('/me', protect, getMyProfile);
router.get('/user/:user_id', getProfileByUserId);

module.exports = router;
