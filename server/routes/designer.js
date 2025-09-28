const express = require('express');
const router = express.Router();
const multer = require('multer');
const { getProjects, getEarnings, uploadFile } = require('../controllers/designerController');
const { authenticate, authorize } = require('../middleware/auth');

const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/') || file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only images and PDFs are allowed.'));
    }
  },
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB
  }
});

router.get('/projects', authenticate, authorize('designer'), getProjects);
router.get('/earnings', authenticate, authorize('designer'), getEarnings);
router.post('/upload', authenticate, authorize('designer'), upload.single('file'), uploadFile);

module.exports = router;
