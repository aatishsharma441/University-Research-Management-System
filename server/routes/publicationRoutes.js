const express = require('express');
const {
  getPublications,
  getPublication,
  createPublication,
  updatePublication,
  deletePublication
} = require('../controllers/publicationController');

const { protect } = require('../middleware/authMiddleware');
const { upload } = require('../config/cloudinary');

const router = express.Router();

router.route('/')
  .get(getPublications)
  .post(protect, upload.single('document'), createPublication);

router.route('/:id')
  .get(getPublication)
  .put(protect, upload.single('document'), updatePublication)
  .delete(protect, deletePublication);

module.exports = router;
