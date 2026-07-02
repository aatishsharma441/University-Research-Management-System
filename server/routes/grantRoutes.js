const express = require('express');
const {
  getGrants, getGrant, createGrant, updateGrant, deleteGrant
} = require('../controllers/grantController');
const { protect } = require('../middleware/authMiddleware');
const { upload } = require('../config/cloudinary');

const router = express.Router();

router.route('/')
  .get(getGrants)
  .post(protect, upload.single('document'), createGrant);

router.route('/:id')
  .get(getGrant)
  .put(protect, upload.single('document'), updateGrant)
  .delete(protect, deleteGrant);

module.exports = router;
