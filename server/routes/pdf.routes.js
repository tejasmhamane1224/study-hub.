const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const pdfController = require('../controllers/pdf.controller');
const { upload } = require('../services/upload.service');
const { uploadLimiter } = require('../middleware/rateLimit');

router.post('/upload/:chapterId', auth, uploadLimiter, upload.single('pdf'), pdfController.uploadPdf);

module.exports = router;
