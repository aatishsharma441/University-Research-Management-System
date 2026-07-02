const express = require('express');
const { summarizePaper, analyzeCitations } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');
const { upload } = require('../config/cloudinary');

const router = express.Router();

router.post('/summarize', protect, upload.single('document'), summarizePaper);
router.post('/analyze-citations', protect, analyzeCitations);

module.exports = router;
