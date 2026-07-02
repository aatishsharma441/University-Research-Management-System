const express = require('express');
const {
  generatePublicationsExcel,
  generateGrantsExcel,
  generateUniversityPDF
} = require('../controllers/reportController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/excel/publications', protect, generatePublicationsExcel);
router.get('/excel/grants', protect, generateGrantsExcel);
router.get('/pdf/university', protect, authorize('Super Admin'), generateUniversityPDF);

module.exports = router;
