const express = require('express');
const {
  getProjects, getProject, createProject, updateProject, deleteProject
} = require('../controllers/projectController');
const { protect } = require('../middleware/authMiddleware');
const { upload } = require('../config/cloudinary');

const router = express.Router();

router.route('/')
  .get(getProjects)
  .post(protect, upload.single('document'), createProject);

router.route('/:id')
  .get(getProject)
  .put(protect, upload.single('document'), updateProject)
  .delete(protect, deleteProject);

module.exports = router;
