const express = require('express');
const {
  getPatents, getPatent, createPatent, updatePatent, deletePatent
} = require('../controllers/patentController');
const { protect } = require('../middleware/authMiddleware');
const { upload } = require('../config/cloudinary');

const router = express.Router();

router.route('/')
  .get(getPatents)
  .post(protect, upload.single('document'), createPatent);

router.route('/:id')
  .get(getPatent)
  .put(protect, upload.single('document'), updatePatent)
  .delete(protect, deletePatent);

module.exports = router;
